import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function UserDetails({ onSubmit }) {
  const [details, setDetails] = useState({
    name: '', age: '', dob: '', gender: '', college: '', dept: ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let errs = {};
    if (!details.name.trim()) errs.name = 'Please enter your name.';
    const ageNum = parseInt(details.age);
    if (isNaN(ageNum) || ageNum < 18 || ageNum > 80) errs.age = 'Valid age (18–80).';
    if (!details.dob) errs.dob = 'Please enter your DOB.';
    if (!details.gender) errs.gender = 'Please select gender.';
    if (!details.college.trim()) errs.college = 'Please enter your institution.';
    if (!details.dept.trim()) errs.dept = 'Please enter your department.';
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) onSubmit(details);
  };

  const updateField = (f, v) => setDetails({ ...details, [f]: v });

  return (
    <div className="grid grid-cols-1 min-h-screen relative z-10 bg-bg">
      <div className="flex items-center justify-center p-12 overflow-y-auto">
        <div className="w-full max-w-[400px]">
          <div className="font-display text-[27px] font-bold mb-1 animate-fadeUp">
            Your <em className="text-gold italic">details</em> please
          </div>
          
          <div className="text-[10px] font-bold tracking-[0.12em] uppercase text-text3 mb-3.5 mt-8 animate-fadeUp" style={{animationDelay: '0.16s'}}>Personal info</div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-fadeUp" style={{animationDelay: '0.16s'}}>
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" placeholder="Your name" value={details.name} onChange={(e) => updateField('name', e.target.value)} />
              {errors.name && <div className="text-[#e87a6a] text-[11px] mt-1">{errors.name}</div>}
            </div>
            <div className="form-group">
              <label>Age *</label>
              <input type="number" placeholder="e.g. 32" min="18" max="80" value={details.age} onChange={(e) => updateField('age', e.target.value)} />
              {errors.age && <div className="text-[#e87a6a] text-[11px] mt-1">{errors.age}</div>}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 animate-fadeUp" style={{animationDelay: '0.16s'}}>
            <div className="form-group">
              <label>Date of Birth *</label>
              <input type="date" value={details.dob} onChange={(e) => updateField('dob', e.target.value)} />
              {errors.dob && <div className="text-[#e87a6a] text-[11px] mt-1">{errors.dob}</div>}
            </div>
            <div className="form-group">
              <label>Gender *</label>
              <div className="flex gap-1.5 flex-wrap">
                {['Male', 'Female', 'Other'].map(g => (
                  <button 
                    key={g}
                    className={`flex-1 min-w-[68px] py-2 px-2 rounded-xl text-[12px] font-semibold transition-all border ${details.gender === g ? 'border-gold bg-gold-dim text-gold2' : 'border-white/10 bg-bg3 text-text2 hover:border-white/20 hover:text-text'}`}
                    onClick={() => updateField('gender', g)}
                  >
                    {g}
                  </button>
                ))}
              </div>
              {errors.gender && <div className="text-[#e87a6a] text-[11px] mt-1">{errors.gender}</div>}
            </div>
          </div>
          
          <div className="h-[1px] bg-white/10 my-5 animate-fadeUp" style={{animationDelay: '0.24s'}}></div>
          
          <div className="text-[10px] font-bold tracking-[0.12em] uppercase text-text3 mb-3.5 animate-fadeUp" style={{animationDelay: '0.24s'}}>Academic info</div>
          
          <div className="form-group animate-fadeUp" style={{animationDelay: '0.24s'}}>
            <label>College / Institution *</label>
            <input type="text" placeholder="e.g. Anna University, Chennai" value={details.college} onChange={(e) => updateField('college', e.target.value)} />
            {errors.college && <div className="text-[#e87a6a] text-[11px] mt-1">{errors.college}</div>}
          </div>
          
          <div className="form-group animate-fadeUp mt-4" style={{animationDelay: '0.24s'}}>
            <label>Department / Subject *</label>
            <input type="text" placeholder="e.g. Computer Science" value={details.dept} onChange={(e) => updateField('dept', e.target.value)} />
            {errors.dept && <div className="text-[#e87a6a] text-[11px] mt-1">{errors.dept}</div>}
          </div>
          
          <button 
            className="btn btn-gold w-full text-[15px] p-3.5 mt-6 animate-fadeUp" 
            style={{animationDelay: '0.32s'}}
            onClick={handleSubmit}
          >
            Start Assessment <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
