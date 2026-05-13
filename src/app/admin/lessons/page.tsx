'use client';

import { useState, useEffect } from 'react';
import { Plus, Trash2, Save, ChevronDown, ChevronUp } from 'lucide-react';

export default function LessonEditor() {
  const [classes, setClasses] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [units, setUnits] = useState<any[]>([]);
  
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('');
  
  const [lesson, setLesson] = useState({
    title: '',
    slug: '',
    author: '',
    intro_text: '',
    status: 'draft',
    order_num: 0,
    concept_tags: [] as string[],
    vocabulary: [] as any[],
    lines: [] as any[]
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/admin/classes').then(res => res.json()).then(setClasses);
  }, []);

  useEffect(() => {
    if (selectedClass) {
      fetch(`/api/admin/subjects?classId=${selectedClass}`).then(res => res.json()).then(setSubjects);
      setSelectedSubject('');
      setSelectedUnit('');
    }
  }, [selectedClass]);

  useEffect(() => {
    if (selectedSubject) {
      fetch(`/api/admin/units?subjectId=${selectedSubject}`).then(res => res.json()).then(setUnits);
      setSelectedUnit('');
    }
  }, [selectedSubject]);

  const addTag = (tag: string) => {
    if (tag && !lesson.concept_tags.includes(tag)) {
      setLesson({ ...lesson, concept_tags: [...lesson.concept_tags, tag] });
    }
  };

  const removeTag = (tag: string) => {
    setLesson({ ...lesson, concept_tags: lesson.concept_tags.filter(t => t !== tag) });
  };

  const addVocabRow = () => {
    setLesson({
      ...lesson,
      vocabulary: [...lesson.vocabulary, { word: '', bangla: '', ipa: '' }]
    });
  };

  const updateVocabRow = (index: number, field: string, value: string) => {
    const newVocab = [...lesson.vocabulary];
    newVocab[index][field] = value;
    setLesson({ ...lesson, vocabulary: newVocab });
  };

  const addLineRow = () => {
    setLesson({
      ...lesson,
      lines: [...lesson.lines, { english: '', bangla: '', words: [] }]
    });
  };

  const updateLineRow = (index: number, field: string, value: any) => {
    const newLines = [...lesson.lines];
    newLines[index][field] = value;
    setLesson({ ...lesson, lines: newLines });
  };

  const addWordToLine = (lineIndex: number) => {
    const newLines = [...lesson.lines];
    newLines[lineIndex].words.push({ word: '', bangla: '', ipa: '', color: 'cyan' });
    setLesson({ ...lesson, lines: newLines });
  };

  const saveLesson = async () => {
    if (!selectedUnit) return alert('Please select a unit');
    setLoading(true);
    const res = await fetch('/api/admin/lessons', {
      method: 'POST',
      body: JSON.stringify({ ...lesson, unit_id: selectedUnit }),
      headers: { 'Content-Type': 'application/json' },
    });
    if (res.ok) alert('Lesson saved!');
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar: Selection */}
      <div className="lg:col-span-1 space-y-6">
        <div className="card-premium space-y-6">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-cyan"></div>
             <h2 className="text-sm font-bold uppercase tracking-widest text-text-primary">System Config</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1.5">Class Level</label>
              <select 
                className="input-premium py-2 text-sm" 
                value={selectedClass} 
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                <option value="">Select Class</option>
                {classes.map(c => <option key={c.id} value={c.id} className="bg-bg-card">{c.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1.5">Subject</label>
              <select 
                className="input-premium py-2 text-sm" 
                value={selectedSubject} 
                onChange={(e) => setSelectedSubject(e.target.value)}
                disabled={!selectedClass}
              >
                <option value="">Select Subject</option>
                {subjects.map(s => <option key={s.id} value={s.id} className="bg-bg-card">{s.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1.5">Unit</label>
              <select 
                className="input-premium py-2 text-sm" 
                value={selectedUnit} 
                onChange={(e) => setSelectedUnit(e.target.value)}
                disabled={!selectedSubject}
              >
                <option value="">Select Unit</option>
                {units.map(u => <option key={u.id} value={u.id} className="bg-bg-card">{u.title}</option>)}
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-border-token">
            <button 
              onClick={saveLesson} 
              disabled={loading || !selectedUnit}
              className="btn-cyan w-full flex items-center justify-center gap-2 h-12"
            >
              <Save size={18} /> {loading ? 'Deploying...' : 'Deploy Lesson'}
            </button>
            <p className="text-[10px] text-center text-text-muted mt-3 font-medium italic">Changes will reflect immediately via ISR</p>
          </div>
        </div>
      </div>

      {/* Main Content: Editor */}
      <div className="lg:col-span-3 space-y-8 pb-20">
        <div className="card-premium space-y-8">
          <div className="flex items-center gap-4">
             <div className="badge-pink">Content Editor</div>
             <div className="h-px flex-1 bg-border-token"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-text-secondary uppercase">Lesson Title</label>
              <input 
                type="text" 
                className="input-premium" 
                value={lesson.title} 
                onChange={(e) => setLesson({...lesson, title: e.target.value})}
                placeholder="e.g. Mr. Moti"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-bold text-text-secondary uppercase">Slug / URI</label>
              <input 
                type="text" 
                className="input-premium" 
                value={lesson.slug} 
                onChange={(e) => setLesson({...lesson, slug: e.target.value})}
                placeholder="e.g. lesson-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-text-secondary uppercase">Educator</label>
              <input 
                type="text" 
                className="input-premium" 
                value={lesson.author} 
                onChange={(e) => setLesson({...lesson, author: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-bold text-text-secondary uppercase">Availability</label>
              <select 
                className="input-premium" 
                value={lesson.status} 
                onChange={(e) => setLesson({...lesson, status: e.target.value})}
              >
                <option value="draft" className="bg-bg-card">Draft Mode</option>
                <option value="published" className="bg-bg-card">Live / Published</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-bold text-text-secondary uppercase">Sequence Order</label>
              <input 
                type="number" 
                className="input-premium" 
                value={lesson.order_num} 
                onChange={(e) => setLesson({...lesson, order_num: parseInt(e.target.value)})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-text-secondary uppercase">Introductory Synopsis</label>
            <textarea 
              className="input-premium min-h-[120px] resize-none" 
              value={lesson.intro_text} 
              onChange={(e) => setLesson({...lesson, intro_text: e.target.value})}
              placeholder="Provide a brief context for this lesson..."
            />
          </div>

          {/* Tags */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-text-secondary uppercase">Concept Archetypes (Tags)</label>
            <div className="flex flex-wrap gap-2">
              {lesson.concept_tags.map(tag => (
                <span key={tag} className="badge-cyan flex items-center gap-2 py-1.5 px-3">
                  #{tag}
                  <button onClick={() => removeTag(tag)} className="hover:text-pink transition-colors"><Trash2 size={12}/></button>
                </span>
              ))}
              <input 
                type="text" 
                className="bg-transparent border-b border-border-token text-xs outline-none px-2 py-1 w-48 focus:border-cyan transition-colors" 
                placeholder="Add tag + Enter"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    addTag(e.currentTarget.value);
                    e.currentTarget.value = '';
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* Vocabulary Builder */}
        <div className="card-premium space-y-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
               <div className="badge-lime">Linguistic Bank</div>
               <h2 className="text-xl font-bold">Vocabulary Builder</h2>
            </div>
            <button onClick={addVocabRow} className="btn-outline-premium flex items-center gap-2 py-2 px-4 border-lime/20 text-lime hover:bg-lime-soft">
              <Plus size={18}/> New Row
            </button>
          </div>
          
          <div className="space-y-4">
            {lesson.vocabulary.map((v, i) => (
              <div key={i} className="flex gap-4 items-end bg-bg-surface p-4 rounded-xl border border-border-token group hover:border-lime/30 transition-all">
                <div className="flex-1 space-y-1.5">
                   <p className="text-[10px] font-bold text-text-muted uppercase px-1">English</p>
                  <input className="input-premium py-2 bg-bg-card" placeholder="Word" value={v.word} onChange={(e) => updateVocabRow(i, 'word', e.target.value)}/>
                </div>
                <div className="flex-1 space-y-1.5">
                   <p className="text-[10px] font-bold text-text-muted uppercase px-1 text-lime">Bangla</p>
                  <input className="input-premium py-2 bg-bg-card text-lime" placeholder="Meaning" value={v.bangla} onChange={(e) => updateVocabRow(i, 'bangla', e.target.value)}/>
                </div>
                <div className="flex-1 space-y-1.5">
                   <p className="text-[10px] font-bold text-text-muted uppercase px-1 text-cyan">IPA / Phonetic</p>
                  <input className="input-premium py-2 bg-bg-card text-cyan" placeholder="[ipa]" value={v.ipa} onChange={(e) => updateVocabRow(i, 'ipa', e.target.value)}/>
                </div>
                <button 
                  onClick={() => setLesson({...lesson, vocabulary: lesson.vocabulary.filter((_, idx) => idx !== i)})}
                  className="p-2.5 text-text-muted hover:text-pink hover:bg-pink-soft rounded-lg transition-all"
                >
                  <Trash2 size={18}/>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Lines Builder */}
        <div className="card-premium space-y-8">
          <div className="flex justify-between items-center">
             <div className="flex items-center gap-4">
               <div className="badge-cyan">Core Content</div>
               <h2 className="text-xl font-bold">Line-by-Line Breakdown</h2>
            </div>
            <button onClick={addLineRow} className="btn-outline-premium flex items-center gap-2 py-2 px-4 border-cyan/20 text-cyan hover:bg-cyan-soft">
              <Plus size={18}/> New Sentence
            </button>
          </div>

          <div className="space-y-10">
            {lesson.lines.map((line, i) => (
              <div key={i} className="bg-bg-surface p-6 rounded-2xl border border-border-token space-y-6 hover:border-cyan/20 transition-all">
                <div className="flex gap-4">
                  <div className="flex-1 space-y-4">
                    <div className="space-y-1.5">
                       <p className="text-[10px] font-bold text-text-muted uppercase px-1">English Source</p>
                       <input className="input-premium bg-bg-card" placeholder="Target sentence..." value={line.english} onChange={(e) => updateLineRow(i, 'english', e.target.value)}/>
                    </div>
                    <div className="space-y-1.5">
                       <p className="text-[10px] font-bold text-lime uppercase px-1">Bangla Translation</p>
                       <input className="input-premium bg-bg-card text-lime" placeholder="Translated meaning..." value={line.bangla} onChange={(e) => updateLineRow(i, 'bangla', e.target.value)}/>
                    </div>
                  </div>
                  <button 
                    onClick={() => setLesson({...lesson, lines: lesson.lines.filter((_, idx) => idx !== i)})}
                    className="p-2.5 text-text-muted hover:text-pink hover:bg-pink-soft rounded-lg h-fit transition-all"
                  >
                    <Trash2 size={20}/>
                  </button>
                </div>

                {/* Nested Words */}
                <div className="pl-6 border-l-2 border-cyan/30 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-[10px] font-bold text-cyan uppercase tracking-widest">Interactive Tooltips</h3>
                    <button onClick={() => addWordToLine(i)} className="text-[10px] font-bold text-text-primary hover:text-cyan flex items-center gap-1 uppercase transition-colors">
                      <Plus size={14}/> Add Match
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {line.words.map((w: any, wi: number) => (
                      <div key={wi} className="bg-bg-card p-3 rounded-xl border border-border-token flex flex-wrap gap-3 items-center">
                        <input className="bg-transparent border-b border-border-token outline-none text-xs w-20 focus:border-cyan" placeholder="Word" value={w.word} onChange={(e) => {
                          const nl = [...lesson.lines];
                          nl[i].words[wi].word = e.target.value;
                          setLesson({...lesson, lines: nl});
                        }}/>
                        <input className="bg-transparent border-b border-border-token outline-none text-xs w-20 text-lime focus:border-lime" placeholder="Bangla" value={w.bangla} onChange={(e) => {
                          const nl = [...lesson.lines];
                          nl[i].words[wi].bangla = e.target.value;
                          setLesson({...lesson, lines: nl});
                        }}/>
                        <input className="bg-transparent border-b border-border-token outline-none text-xs w-20 text-cyan focus:border-cyan" placeholder="IPA" value={w.ipa} onChange={(e) => {
                          const nl = [...lesson.lines];
                          nl[i].words[wi].ipa = e.target.value;
                          setLesson({...lesson, lines: nl});
                        }}/>
                        <button onClick={() => {
                          const nl = [...lesson.lines];
                          nl[i].words.splice(wi, 1);
                          setLesson({...lesson, lines: nl});
                        }} className="text-text-muted hover:text-pink ml-auto transition-colors"><Trash2 size={14}/></button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
