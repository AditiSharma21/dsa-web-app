import React, { useEffect, useState, useContext } from 'react';
import { api } from '../api';
import localQuestions from '../data/questions.json';
import { UserContext } from '../context/UserContext';

export default function DsaSheet(){
  const [questions, setQuestions] = useState([]);
  const { user } = useContext(UserContext);

  useEffect(()=> {
    setQuestions(localQuestions);
  }, []);

  const mark = async (qid, status) => {
    if (!localStorage.getItem('token')) {
      alert('Login to save progress');
      return;
    }
    try {
      await api.post('/questions/progress', { questionId: qid, status });
      alert('Progress saved');
    } catch (err) {
      alert('Failed to save');
    }
  };

  return (
    <div>
      <h2>DSA Sheet</h2>
      {questions.map(q=>(
        <div className="card" key={q.qid}>
          <h4>{q.title} {q.premium && <span style={{color:'gold'}}>Premium</span>}</h4>
          <p><b>Difficulty:</b> {q.difficulty} <b>Tags:</b> {q.tags.join(', ')}</p>
          <p>{q.description}</p>
          <div>
            <button onClick={()=>mark(q.qid,'done')}>Done</button>
            <button onClick={()=>mark(q.qid,'revisit')}>Revisit</button>
            <button onClick={()=>mark(q.qid,'todo')}>Todo</button>
          </div>
        </div>
      ))}
    </div>
  );
}
