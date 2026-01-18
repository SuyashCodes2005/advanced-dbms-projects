// Load students and exams for dropdowns
async function loadData() {
    const studentsRes = await fetch('/api/students');
    const students = await studentsRes.json();

    const examsRes = await fetch('/api/exams');
    const exams = await examsRes.json();

    const studentSelect = document.getElementById('result_student');
    const examSelect = document.getElementById('result_exam');

    studentSelect.innerHTML = '';
    examSelect.innerHTML = '';

    students.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.student_id;
        opt.textContent = s.name;
        studentSelect.appendChild(opt);
    });

    exams.forEach(e => {
        const opt = document.createElement('option');
        opt.value = e.exam_id;
        opt.textContent = e.subject;
        examSelect.appendChild(opt);
    });

    loadResults();
}

// Add Student
async function addStudent() {
    const name = document.getElementById('student_name').value;
    const email = document.getElementById('student_email').value;

    if(!name || !email) return alert('Fill both fields');

    await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({name, email})
    });

    document.getElementById('student_name').value = '';
    document.getElementById('student_email').value = '';
    loadData();
}

// Add Exam
async function addExam() {
    const subject = document.getElementById('exam_subject').value;
    const total = document.getElementById('exam_total').value;

    if(!subject || !total) return alert('Fill both fields');

    await fetch('/api/exams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({subject, total_marks: total})
    });

    document.getElementById('exam_subject').value = '';
    document.getElementById('exam_total').value = '';
    loadData();
}

// Add Result
async function addResult() {
    const student_id = document.getElementById('result_student').value;
    const exam_id = document.getElementById('result_exam').value;
    const marks_obtained = document.getElementById('marks_obtained').value;

    if(!marks_obtained) return alert('Enter marks');

    await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({student_id, exam_id, marks_obtained})
    });

    document.getElementById('marks_obtained').value = '';
    loadResults();
}

// Load Results
async function loadResults() {
    const res = await fetch('/api/results');
    const results = await res.json();

    const container = document.getElementById('results');
    container.innerHTML = '';
    results.forEach(r => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `<strong>${r.student}</strong><br>${r.exam}: ${r.marks_obtained} marks`;
        container.appendChild(div);
    });
}

// Initial Load
window.onload = loadData;
