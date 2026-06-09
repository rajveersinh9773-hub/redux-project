const initialState = {
  students: []
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "add":
      return {
        ...state,
        students: [...state.students, action.payload]
      };

    case "remove":
      return {
        ...state,
        students: state.students.filter(
          (student) => student.id !== action.payload
        )
      };

    case "edit":
      return {
        ...state,
        students: state.students.map((student) =>
          student.id === action.payload.id
            ? action.payload
            : student
        )
      };

    default:
      return state;
  }
};

export default reducer;