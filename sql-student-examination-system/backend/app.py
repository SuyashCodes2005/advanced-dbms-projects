from flask import Flask, render_template, request, jsonify
import mysql.connector

app = Flask(__name__)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="YOUR_DB_PASSWORD",
    database="student_exam"
)
cursor = db.cursor(dictionary=True)

# Render frontend
@app.route('/')
def index():
    return render_template('index.html')

# --- API Endpoints ---

# Get students
@app.route('/api/students')
def get_students():
    cursor.execute("SELECT * FROM students")
    return jsonify(cursor.fetchall())

# Add student
@app.route('/api/students', methods=['POST'])
def add_student():
    data = request.get_json()
    cursor.execute("INSERT INTO students (name, email) VALUES (%s, %s)", (data['name'], data['email']))
    db.commit()
    return jsonify({"message": "Student added successfully"}), 201

# Get exams
@app.route('/api/exams')
def get_exams():
    cursor.execute("SELECT * FROM exams")
    return jsonify(cursor.fetchall())

# Add exam
@app.route('/api/exams', methods=['POST'])
def add_exam():
    data = request.get_json()
    cursor.execute("INSERT INTO exams (subject, total_marks) VALUES (%s, %s)", (data['subject'], data['total_marks']))
    db.commit()
    return jsonify({"message": "Exam added successfully"}), 201

# Get results
@app.route('/api/results')
def get_results():
    query = """SELECT r.result_id, s.name AS student, e.subject AS exam, r.marks_obtained 
               FROM results r
               JOIN students s ON r.student_id = s.student_id
               JOIN exams e ON r.exam_id = e.exam_id"""
    cursor.execute(query)
    return jsonify(cursor.fetchall())

# Add result
@app.route('/api/results', methods=['POST'])
def add_result():
    data = request.get_json()
    cursor.execute(
        "INSERT INTO results (student_id, exam_id, marks_obtained) VALUES (%s, %s, %s)",
        (data['student_id'], data['exam_id'], data['marks_obtained'])
    )
    db.commit()
    return jsonify({"message": "Result added successfully"}), 201

if __name__ == '__main__':
    app.run(debug=True)
