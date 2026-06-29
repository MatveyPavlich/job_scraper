const submitBtn = document.getElementById("job_title_submit");
const inputField = document.getElementById("job_title");

async function getJobs(jobName) {
    console.log(jobName);
    // const res = await fetch(`/api/jobs?${jobName}`)
    const res = await fetch(`http://localhost:8000`)
    return await res.json()
}

submitBtn.addEventListener("click", () => getJobs(inputField.value))