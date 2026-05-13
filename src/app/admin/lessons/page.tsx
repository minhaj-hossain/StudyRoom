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
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-xl font-bold text-glow-cyan">Selection</h2>
          
          <div>
            <label className="block text-sm opacity-70 mb-1">Class</label>
            <select 
              className="input-field" 
              value={selectedClass} 
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="">Select Class</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm opacity-70 mb-1">Subject</label>
            <select 
              className="input-field" 
              value={selectedSubject} 
              onChange={(e) => setSelectedSubject(e.target.value)}
              disabled={!selectedClass}
            >
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm opacity-70 mb-1">Unit</label>
            <select 
              className="input-field" 
              value={selectedUnit} 
              onChange={(e) => setSelectedUnit(e.target.value)}
              disabled={!selectedSubject}
            >
              <option value="">Select Unit</option>
              {units.map(u => <option key={u.id} value={u.id}>{u.title}</option>)}
            </select>
          </div>

          <div className="pt-4">
            <button 
              onClick={saveLesson} 
              disabled={loading || !selectedUnit}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <Save size={18} /> {loading ? 'Saving...' : 'Save Lesson'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: Editor */}
      <div className="lg:col-span-3 space-y-8 pb-20">
        <div className="glass-card p-8 space-y-6">
          <h2 className="text-2xl font-bold text-glow-pink">Lesson Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm opacity-70 mb-1">Lesson Title</label>
              <input 
                type="text" 
                className="input-field" 
                value={lesson.title} 
                onChange={(e) => setLesson({...lesson, title: e.target.value})}
                placeholder="e.g. Mr. Moti"
              />
            </div>
            <div>
              <label className="block text-sm opacity-70 mb-1">Slug</label>
              <input 
                type="text" 
                className="input-field" 
                value={lesson.slug} 
                onChange={(e) => setLesson({...lesson, slug: e.target.value})}
                placeholder="e.g. lesson-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm opacity-70 mb-1">Author</label>
              <input 
                type="text" 
                className="input-field" 
                value={lesson.author} 
                onChange={(e) => setLesson({...lesson, author: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm opacity-70 mb-1">Status</label>
              <select 
                className="input-field" 
                value={lesson.status} 
                onChange={(e) => setLesson({...lesson, status: e.target.value})}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div>
              <label className="block text-sm opacity-70 mb-1">Order</label>
              <input 
                type="number" 
                className="input-field" 
                value={lesson.order_num} 
                onChange={(e) => setLesson({...lesson, order_num: parseInt(e.target.value)})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm opacity-70 mb-1">Intro Text</label>
            <textarea 
              className="input-field min-h-[100px]" 
              value={lesson.intro_text} 
              onChange={(e) => setLesson({...lesson, intro_text: e.target.value})}
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm opacity-70 mb-2">Concept Tags</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {lesson.concept_tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-[var(--primary)]/20 text-[var(--primary)] rounded-full text-sm flex items-center gap-2">
                  {tag}
                  <button onClick={() => removeTag(tag)} className="hover:text-white"><Trash2 size={12}/></button>
                </span>
              ))}
            </div>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Type tag and press enter"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  addTag(e.currentTarget.value);
                  e.currentTarget.value = '';
                }
              }}
            />
          </div>
        </div>

        {/* Vocabulary Builder */}
        <div className="glass-card p-8 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-glow-lime">Vocabulary Builder</h2>
            <button onClick={addVocabRow} className="btn-secondary flex items-center gap-2 py-2 px-4">
              <Plus size={18}/> Add Word
            </button>
          </div>
          
          <div className="space-y-4">
            {lesson.vocabulary.map((v, i) => (
              <div key={i} className="flex gap-4 items-end bg-white/5 p-4 rounded-xl">
                <div className="flex-1">
                  <input 
                    className="input-field" 
                    placeholder="Word" 
                    value={v.word} 
                    onChange={(e) => updateVocabRow(i, 'word', e.target.value)}
                  />
                </div>
                <div className="flex-1">
                  <input 
                    className="input-field" 
                    placeholder="Bangla" 
                    value={v.bangla} 
                    onChange={(e) => updateVocabRow(i, 'bangla', e.target.value)}
                  />
                </div>
                <div className="flex-1">
                  <input 
                    className="input-field" 
                    placeholder="IPA" 
                    value={v.ipa} 
                    onChange={(e) => updateVocabRow(i, 'ipa', e.target.value)}
                  />
                </div>
                <button 
                  onClick={() => setLesson({...lesson, vocabulary: lesson.vocabulary.filter((_, idx) => idx !== i)})}
                  className="p-3 text-pink-500 hover:bg-pink-500/10 rounded-xl"
                >
                  <Trash2 size={20}/>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Lines Builder */}
        <div className="glass-card p-8 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-glow-cyan">Line-by-Line Content</h2>
            <button onClick={addLineRow} className="btn-primary flex items-center gap-2 py-2 px-4">
              <Plus size={18}/> Add Sentence
            </button>
          </div>

          <div className="space-y-8">
            {lesson.lines.map((line, i) => (
              <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1 space-y-4">
                    <input 
                      className="input-field" 
                      placeholder="English Sentence" 
                      value={line.english} 
                      onChange={(e) => updateLineRow(i, 'english', e.target.value)}
                    />
                    <input 
                      className="input-field text-[var(--accent)]" 
                      placeholder="Bangla Translation" 
                      value={line.bangla} 
                      onChange={(e) => updateLineRow(i, 'bangla', e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={() => setLesson({...lesson, lines: lesson.lines.filter((_, idx) => idx !== i)})}
                    className="p-3 text-pink-500 hover:bg-pink-500/10 rounded-xl h-fit"
                  >
                    <Trash2 size={20}/>
                  </button>
                </div>

                {/* Nested Words */}
                <div className="pl-6 border-l-2 border-[var(--primary)]/30 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-bold opacity-70">Interactive Words</h3>
                    <button onClick={() => addWordToLine(i)} className="text-xs text-[var(--primary)] hover:underline flex items-center gap-1">
                      <Plus size={14}/> Add Tooltip Word
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {line.words.map((w: any, wi: number) => (
                      <div key={wi} className="bg-white/5 p-3 rounded-lg flex flex-wrap gap-2">
                        <input className="bg-transparent border-b border-white/10 outline-none text-xs w-20" placeholder="Word" value={w.word} onChange={(e) => {
                          const nl = [...lesson.lines];
                          nl[i].words[wi].word = e.target.value;
                          setLesson({...lesson, lines: nl});
                        }}/>
                        <input className="bg-transparent border-b border-white/10 outline-none text-xs w-20 text-[var(--accent)]" placeholder="Bangla" value={w.bangla} onChange={(e) => {
                          const nl = [...lesson.lines];
                          nl[i].words[wi].bangla = e.target.value;
                          setLesson({...lesson, lines: nl});
                        }}/>
                        <input className="bg-transparent border-b border-white/10 outline-none text-xs w-20 text-[var(--primary)]" placeholder="IPA" value={w.ipa} onChange={(e) => {
                          const nl = [...lesson.lines];
                          nl[i].words[wi].ipa = e.target.value;
                          setLesson({...lesson, lines: nl});
                        }}/>
                        <button onClick={() => {
                          const nl = [...lesson.lines];
                          nl[i].words.splice(wi, 1);
                          setLesson({...lesson, lines: nl});
                        }} className="text-pink-500 ml-auto"><Trash2 size={14}/></button>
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
