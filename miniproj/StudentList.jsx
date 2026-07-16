import { useSelector, useDispatch } from "react-redux";
import { deleteStudent } from "../miniproj/StudentSlice";

function StudentList() {
  const students = useSelector((state) => state.students.studentList);

  const dispatch = useDispatch();

  return (
    <div>
      <h2>Student List</h2>

      {students.map((student) => (
        <div key={student.id}>
          {student.name} - {student.age}

          <button
            onClick={() => dispatch(deleteStudent(student.id))}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;