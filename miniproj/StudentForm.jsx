import { useReducer } from "react";
import { useDispatch } from "react-redux";
import { addStudent } from "../miniproj/StudentSlice";
import { formReducer, initialState } from "../miniproj/FormReducer";

function StudentForm() {
  const [state, dispatchForm] = useReducer(formReducer, initialState);

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();

    dispatch(
      addStudent({
        id: Date.now(),
        name: state.name,
        age: state.age,
      })
    );

    dispatchForm({ type: "RESET" });
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        placeholder="Name"
        value={state.name}
        onChange={(e) =>
          dispatchForm({
            type: "SET_NAME",
            payload: e.target.value,
          })
        }
      />

      <input
        placeholder="Age"
        value={state.age}
        onChange={(e) =>
          dispatchForm({
            type: "SET_AGE",
            payload: e.target.value,
          })
        }
      />

      <button>Add Student</button>
    </form>
  );
}

export default StudentForm;