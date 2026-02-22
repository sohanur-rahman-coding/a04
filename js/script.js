// -------------- step - 1 ; count 3 items ----------------
let interviewCount = [];
let rejectedCount = [];
let currentStatus = "all-sort";

let allCards = document.getElementById("allCards");
let total = document.getElementById("total");
let interview = document.getElementById("interview");
let rejected = document.getElementById("rejected");

// step - last ----------- change job status
let jobStatus = document.getElementById("job-status");
function updateJob() {
  let totalJobs = allCards.children.length;

  if (currentStatus == "all-sort") {
    jobStatus.innerText = totalJobs + " jobs";
  } else if (currentStatus == "interview-sort") {
    jobStatus.innerText = interviewCount.length + " of " + totalJobs + " jobs";
  } else if (currentStatus == "rejected-sort") {
    jobStatus.innerText = rejectedCount.length + " of " + totalJobs + " jobs";
  }
}


function counter() {
  total.innerText = allCards.querySelectorAll(".card").length;
  interview.innerText = interviewCount.length;
  rejected.innerText = rejectedCount.length;
  updateJob();
}

counter();


//---------------------- step - 2 --- 3 btn click and color change --------------

let allSort = document.getElementById("all-sort");
let interviewSort = document.getElementById("interview-sort");
let rejectedSort = document.getElementById("rejected-sort");

function toggleBtn(id) {
  allSort.classList.add("bg-white", "text-gray-500");
  interviewSort.classList.add("bg-white", "text-gray-500");
  rejectedSort.classList.add("bg-white", "text-gray-500");

  allSort.classList.remove("bg-blue-500", "text-white");
  interviewSort.classList.remove("bg-blue-500", "text-white");
  rejectedSort.classList.remove("bg-blue-500", "text-white");

  let selectedBtn = document.getElementById(id);
  currentStatus = id;
  console.log(currentStatus);

  selectedBtn.classList.remove("bg-white", "text-gray-500");
  selectedBtn.classList.add("bg-blue-500", "text-white");

  // hide and sick
  if (id == "interview-sort") {
    allCards.classList.add("hidden");
    filterSection.classList.remove("hidden");
    showInterview();
  } else if (id == "all-sort") {
    allCards.classList.remove("hidden");
    filterSection.classList.add("hidden");
  } else if (id == "rejected-sort") {
    allCards.classList.add("hidden");
    filterSection.classList.remove("hidden");
    showRejected();
  }

}

// ------------ step-3 --- click btn interview or rejected and it will be count -------------

let mainContainer = document.querySelector("main");
mainContainer.addEventListener("click", function (event) {
  if (event.target.classList.contains("interview-btn")) {
    let parentNode = event.target.parentNode.parentNode;

    let tittle = parentNode.querySelector(".card-tittle").innerText;
    let bioOne = parentNode.querySelector(".bio-one").innerText;
    let bioTwo = parentNode.querySelector(".bio-two").innerText;
    let status = parentNode.querySelector(".status");
    let bioThree = parentNode.querySelector(".bio-three").innerText;
    status.innerText = "INTERVIEW";
    status.className =
      "status inline-block px-3 py-2 text-xs font-semibold rounded-md bg-green-100 text-green-600";

    let cardInfo = {
      tittle,
      bioOne,
      bioTwo,
      status: "INTERVIEW",
      bioThree,
    };

    let interviewExist = interviewCount.find(
      (item) => item.tittle == cardInfo.tittle,
    );

    if (!interviewExist) {
      interviewCount.push(cardInfo);
    }

    rejectedCount = rejectedCount.filter(
      (item) => item.tittle != cardInfo.tittle,
    );
    if (currentStatus == "rejected-sort") {
      showRejected();
    }
    counter();

  } else if (event.target.classList.contains("rejected-btn")) {
    let parentNode = event.target.parentNode.parentNode;

    let tittle = parentNode.querySelector(".card-tittle").innerText;
    let bioOne = parentNode.querySelector(".bio-one").innerText;
    let bioTwo = parentNode.querySelector(".bio-two").innerText;
    let status = parentNode.querySelector(".status");
    let bioThree = parentNode.querySelector(".bio-three").innerText;
    status.innerText = "REJECTED";
    status.className =
      "status inline-block px-3 py-2 text-xs font-semibold rounded-md bg-red-100 text-red-600";

    let cardInfo = {
      tittle,
      bioOne,
      bioTwo,
      status: "REJECTED",
      bioThree,
    };

    let rejectedExist = rejectedCount.find(
      (item) => item.tittle == cardInfo.tittle,
    );

    if (!rejectedExist) {
      rejectedCount.push(cardInfo);
    }

    interviewCount = interviewCount.filter(
      (item) => item.tittle != cardInfo.tittle,
    );
    if (currentStatus == "interview-sort") {
      showInterview();
    }
    counter();

  } else if (event.target.closest(".delete-btn")) {   /* parantNode use korle proper  delete hocce na, closest useing ok  */
    let parentNode = event.target.closest(".card")

    let tittle = parentNode.querySelector(".card-tittle").innerText;

    parentNode.remove();

    interviewCount = interviewCount.filter((item) => item.tittle != tittle);

    rejectedCount = rejectedCount.filter((item) => item.tittle != tittle);

    counter();
    if (allCards.children.length === 0) {
  allCards.innerHTML = `
    <div class="bg-white py-16 px-10 text-center rounded-xl">
    <img class="mx-auto" src="jobs.png" alt="">
      <h2 class="text-xl font-semibold text-gray-600">No jobs available</h2>
      <p class="text-gray-400 text-sm mt-2">
        Check back soon for new job opportunities
      </p>
    </div>
  `;
}


    if (currentStatus == "interview-sort") {
      showInterview();
    }
    if (currentStatus == "rejected-sort") {
      showRejected();
    }

  }
});

// -------------------- step-4-- interview show in ui ------------------
let filterSection = document.getElementById("filtered-section");
function showInterview() {
  filterSection.innerHTML = "";
  if (interviewCount.length === 0) {
    filterSection.innerHTML = `
      <div class="bg-white py-16 px-10 text-center rounded-xl">
      <img class="mx-auto" src="jobs.png" alt="">
        <h2 class="text-xl font-semibold text-gray-600">No jobs available</h2>
        <p class="text-gray-400 text-sm mt-2">
          Check back soon for new job opportunities
        </p>
      </div>
    `;
    return;
  }
  for (let i of interviewCount) {
    // console.log(i);

    let newDiv = document.createElement("div");
    newDiv.innerHTML = `
              <div class="card flex justify-between bg-white rounded-xl p-8">
        <div class="space-y-4">
          <div>
            <p class="card-tittle text-4xl">${i.tittle}</p>
            <p class="bio-one">${i.bioOne}</p>
          </div>

          <p class="bio-two">${i.bioTwo}</p>

          <span class="status inline-block px-3 py-2 text-xs font-semibold rounded-md bg-green-100 text-green-600">
            ${i.status}
          </span>

          <p class="bio-three">${i.bioThree}</p>

          <div class="flex gap-5">
            <button class="interview-btn cursor-pointer hover:bg-green-200 text-green-600 border border-green-600 px-2 py-1 rounded-sm">
              INTERVIEW
            </button>
            <button class="rejected-btn cursor-pointer hover:bg-red-200 text-red-600 border border-red-600 px-2 py-1 rounded-sm">
              REJECTED
            </button>
          </div>
        </div>

        <div>
          <button class="delete-btn cursor-pointer bg-gray-200 px-2 py-2 rounded-full">
            <img src="Trash.png" alt="" />
          </button>
        </div>
      </div>

        
        `;
    filterSection.appendChild(newDiv);
  }
}

// -------------------- step-5-- rejected show in ui ------------------

function showRejected() {
  filterSection.innerHTML = "";
  if (rejectedCount.length === 0) {
    filterSection.innerHTML = `
          <div class="bg-white py-16 px-10 text-center rounded-xl">
      <img class="mx-auto" src="jobs.png" alt="">
        <h2 class="text-xl font-semibold text-gray-600">No jobs available</h2>
        <p class="text-gray-400 text-sm mt-2">
          Check back soon for new job opportunities
        </p>
      </div>
    `;
    return;
  }
  
  for (let i of rejectedCount) {
    // console.log(i);

    let newDiv = document.createElement("div");
    newDiv.innerHTML = `
              <div class="card flex justify-between bg-white rounded-xl p-8">
        <div class="space-y-4">
          <div>
            <p class="card-tittle text-4xl">${i.tittle}</p>
            <p class="bio-one">${i.bioOne}</p>
          </div>

          <p class="bio-two">${i.bioTwo}</p>

          <span class="status inline-block px-3 py-2 text-xs font-semibold rounded-md bg-red-100 text-red-600">
  ${i.status}
</span>

          <p class="bio-three">${i.bioThree}</p>

          <div class="flex gap-5">
            <button class="interview-btn cursor-pointer hover:bg-green-200 text-green-600 border border-green-600 px-2 py-1 rounded-sm">
              INTERVIEW
            </button>
            <button class="rejected-btn cursor-pointer hover:bg-red-200 text-red-600 border border-red-600 px-2 py-1 rounded-sm">
              REJECTED
            </button>
          </div>
        </div>

        <div>
          <button class="delete-btn cursor-pointer bg-gray-200 px-2 py-2 rounded-full">
            <img src="Trash.png" alt="" />
          </button>
        </div>
      </div>

        
        `;
    filterSection.appendChild(newDiv);
  }
}


