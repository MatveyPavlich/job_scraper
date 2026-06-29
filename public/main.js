const submitBtn = document.getElementById("job_title_submit")
const inputField = document.getElementById("job_title")
const jobList = document.getElementById("job_list")

function renderJobs(jobs) {
  jobList.innerHTML = ''

  for (const job of jobs) {
    const listItem = document.createElement('li')
    listItem.textContent = `${job.title} - ${new Date(job.createdAt).toLocaleString()}`
    jobList.append(listItem)
  }
}

async function getJobs(jobName) {
  const res = await fetch('/api/jobs', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ jobName })
  })

  const data = await res.json()
  renderJobs(data.jobs)
}

async function loadJobs() {
  const res = await fetch('/api/jobs')
  const data = await res.json()
  renderJobs(data.jobs)
}

submitBtn.addEventListener("click", () => getJobs(inputField.value))

loadJobs()
