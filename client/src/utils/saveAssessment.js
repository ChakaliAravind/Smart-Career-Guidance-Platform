const saveAssessment = (data) => {
  const history =
    JSON.parse(localStorage.getItem("assessmentHistory")) || [];

  history.push({
    ...data,
    date: new Date().toLocaleString(),
  });

  localStorage.setItem(
    "assessmentHistory",
    JSON.stringify(history)
  );
};

export default saveAssessment;