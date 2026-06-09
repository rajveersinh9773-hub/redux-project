export const add = (student) => {
  return {
    type: "add",
    payload: student
  };
};

export const edit = (student) => {
  return {
    type: "edit",
    payload: student
  };
};

export const remove = (id) => {
  return {
    type: "remove",
    payload: id
  };
};
