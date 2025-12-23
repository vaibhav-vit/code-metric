// document.addEventListener("DOMContentLoaded" , function(){
   
//  const searchButton = document.getElementById("search-btn");
// const usernameInput = document.getElementById("user-input");
// const statsContainer = document.querySelector(".stats-container");
// const errorMsg = document.getElementById("error-msg");

// const easyProgressCircle = document.querySelector(".easy-progress");
// const mediumProgressCircle = document.querySelector(".medium-progress");
// const hardProgressCircle = document.querySelector(".hard-progress");

// const easyLabel = document.getElementById("easy-label");
// const mediumLabel = document.getElementById("medium-label");
// const hardLabel = document.getElementById("hard-label");
// const cardStatsContainer = document.querySelector(".stats-cards");


// // return true or false based on a regex
// function validateUsername(username){
//     if(username.trim()===""){
//         alert("Username should not be empty");
//         return false;
//     }
//     const regex = /^[a-zA-Z0-9_-]{1,15}$/;
//     const isMatching = regex.test(username);
//     if(!isMatching){
//         alert("Invalid Username");
//     }
//     return isMatching;

// }
// async function fetchUserDetails(username){
//     errorMsg.textContent = "";
//     errorMsg.classList.remove("show");
  
//     try {
      
//       searchButton.textContent = "Searching...";
//       searchButton.disabled = true;
//       const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
//       document.addEventListener("DOMContentLoaded" , function(){
   
//  const searchButton = document.getElementById("search-btn");
// const usernameInput = document.getElementById("user-input");
// const statsContainer = document.querySelector(".stats-container");
// const errorMsg = document.getElementById("error-msg");

// const easyProgressCircle = document.querySelector(".easy-progress");
// const mediumProgressCircle = document.querySelector(".medium-progress");
// const hardProgressCircle = document.querySelector(".hard-progress");

// const easyLabel = document.getElementById("easy-label");
// const mediumLabel = document.getElementById("medium-label");
// const hardLabel = document.getElementById("hard-label");
// const cardStatsContainer = document.querySelector(".stats-cards");


// // return true or false based on a regex
// function validateUsername(username){
//     if(username.trim()===""){
//         alert("Username should not be empty");
//         return false;
//     }
//     const regex = /^[a-zA-Z0-9_-]{1,15}$/;
//     const isMatching = regex.test(username);
//     if(!isMatching){
//         alert("Invalid Username");
//     }
//     return isMatching;

// }
// async function fetchUserDetails(username){
//     errorMsg.textContent = "";
//     errorMsg.classList.remove("show");
  
//     try {
      
//       searchButton.textContent = "Searching...";
//       searchButton.disabled = true;
//       const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
//        const response = await fetch(url);
//     // const proxyUrl ='https://cors-anywhere.herokuapp.com/'
//     // const targetUrl = "https://leetcode.com/graphql/";

// // const myHeaders = new Headers();
// // myHeaders.append("Content-Type", "application/json");

// // const graphql = JSON.stringify({
// //   query: `
// //     query userSessionProgress($username: String!) {
// //       matchedUser(username: $username) {
// //         submitStats {
// //           acSubmissionNum {
// //             difficulty
// //             count
// //             submissions
// //           }
// //         }
// //       }
// //       allQuestionsCount {
// //         difficulty
// //         count
// //       }
// //     }
// //   `,
// //   variables: {
// //     username: username
// //   }
// // });

// // const requestOptions = {
// //   method: "POST",
// //   headers: {
// //   "Content-Type": "application/json"
// // },

// // //   headers: myHeaders,
// //   body: graphql,
// //   redirect: "follow"
// // };

// // // Example fetch call
// // fetch(targetUrl, requestOptions)
// //   .then(response => response.json())
// //   .then(result => console.log(result))
// //   .catch(error => console.error(error));

    


//     // const response = await fetch( proxyUrl+targetUrl , requestOptions);
//     if(!response.ok){
//          throw new Error("Unable to fetch the User details");
//         }
//         const parsedData= await response.json();
//         // console.log("Logging data: ",parsedData);

    
//         displayUserData(parsedData);
//   } 



//   catch(error){
    
//     // errorMsg.textContent = "No data found";
//     // errorMsg.style.color = "white";
//      errorMsg.textContent = "No data found";
//     errorMsg.classList.add("show");

//   }

//   finally {
//   searchButton.textContent = "Search";
//   searchButton.disabled = false;
// }


// }


// function updateProgress(solved, total,label,circle){
//     const progressDegree=(solved/total)*100;
//     circle.style.setProperty("--progress-degree", `${progressDegree}%`);
//     label.textContent=`${solved}/${total}`;

// }

//     function displayUserData(parsedData){
//         const totalQues = parsedData.data.allQuestionsCount[0].count;
//          const totalEasyQues = parsedData.data.allQuestionsCount[1].count;
//          const totalMediumQues = parsedData.data.allQuestionsCount[2].count;
//          const totalHardQues = parsedData.data.allQuestionsCount[3].count;


//          const solvedTotalQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[0].count;
//           const solvedTotalEasyQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[1].count;
//            const solvedTotalMediumQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[2].count;
//             const solvedTotalHardQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[3].count;

//             updateProgress(solvedTotalEasyQues,totalEasyQues ,easyLabel,easyProgressCircle);
//             updateProgress(solvedTotalMediumQues,totalMediumQues ,mediumLabel,mediumProgressCircle);
//             updateProgress(solvedTotalHardQues,totalHardQues ,hardLabel,hardProgressCircle);

//             const submissions =
//   parsedData.data.matchedUser.submitStats.acSubmissionNum;

// const cardsData = [
//   { label: "Overall Submissions", value: submissions[0].submissions },
//   { label: "Overall Easy Submissions", value: submissions[1].submissions },
//   { label: "Overall Medium Submissions", value: submissions[2].submissions },
//   { label: "Overall Hard Submissions", value: submissions[3].submissions }
// ];

//             // const cardsData=[
//             //     {label: "Overall Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[0].submitStats},
//             //      {label: "Overall Easy Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[1].submitStats},
//             //       {label: "Overall Medium Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[2].submitStats},
//             //        {label: "Overall Hard Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[3].submitStats},
//             // ];
            
//        cardStatsContainer.innerHTML = cardsData
//   .map(data => `
//     <div class="card">
//       <h3>${data.label}</h3>
//       <p>${data.value}</p>
//     </div>
//   `)
//   .join("");

//     }
    


// searchButton.addEventListener('click' , function(){
//     const username = usernameInput.value;
//     console.log("logging username" , username);
//     if(validateUsername(username)){
//         fetchUserDetails(username);
//     }

// })

// })
//     // const proxyUrl ='https://cors-anywhere.herokuapp.com/'
//     // const targetUrl = "https://leetcode.com/graphql/";

// // const myHeaders = new Headers();
// // myHeaders.append("Content-Type", "application/json");

// // const graphql = JSON.stringify({
// //   query: `
// //     query userSessionProgress($username: String!) {
// //       matchedUser(username: $username) {
// //         submitStats {
// //           acSubmissionNum {
// //             difficulty
// //             count
// //             submissions
// //           }
// //         }
// //       }
// //       allQuestionsCount {
// //         difficulty
// //         count
// //       }
// //     }
// //   `,
// //   variables: {
// //     username: username
// //   }
// // });

// // const requestOptions = {
// //   method: "POST",
// //   headers: {
// //   "Content-Type": "application/json"
// // },

// // //   headers: myHeaders,
// //   body: graphql,
// //   redirect: "follow"
// // };

// // // Example fetch call
// // fetch(targetUrl, requestOptions)
// //   .then(response => response.json())
// //   .then(result => console.log(result))
// //   .catch(error => console.error(error));

    


//     // const response = await fetch( proxyUrl+targetUrl , requestOptions);
//     if(!response.ok){
//          throw new Error("Unable to fetch the User details");
//         }
//         const parsedData= await response.json();
//         console.log("Logging data: ",parsedData);

    
//         displayUserData(parsedData);
//   } 



//   catch(error){
    
//     // errorMsg.textContent = "No data found";
//     // errorMsg.style.color = "white";
//      errorMsg.textContent = "No data found";
//     errorMsg.classList.add("show");

//   }

//   finally {
//   searchButton.textContent = "Search";
//   searchButton.disabled = false;
// }


// }


// function updateProgress(solved, total,label,circle){
//     const progressDegree=(solved/total)*100;
//     circle.style.setProperty("--progress-degree", `${progressDegree}%`);
//     label.textContent=`${solved}/${total}`;

// }

//     function displayUserData(parsedData){
//         const totalQues = parsedData.data.allQuestionsCount[0].count;
//          const totalEasyQues = parsedData.data.allQuestionsCount[1].count;
//          const totalMediumQues = parsedData.data.allQuestionsCount[2].count;
//          const totalHardQues = parsedData.data.allQuestionsCount[3].count;


//          const solvedTotalQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[0].count;
//           const solvedTotalEasyQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[1].count;
//            const solvedTotalMediumQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[2].count;
//             const solvedTotalHardQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[3].count;

//             updateProgress(solvedTotalEasyQues,totalEasyQues ,easyLabel,easyProgressCircle);
//             updateProgress(solvedTotalMediumQues,totalMediumQues ,mediumLabel,mediumProgressCircle);
//             updateProgress(solvedTotalHardQues,totalHardQues ,hardLabel,hardProgressCircle);

//             const submissions =
//   parsedData.data.matchedUser.submitStats.acSubmissionNum;

// const cardsData = [
//   { label: "Overall Submissions", value: submissions[0].submissions },
//   { label: "Overall Easy Submissions", value: submissions[1].submissions },
//   { label: "Overall Medium Submissions", value: submissions[2].submissions },
//   { label: "Overall Hard Submissions", value: submissions[3].submissions }
// ];

//             // const cardsData=[
//             //     {label: "Overall Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[0].submitStats},
//             //      {label: "Overall Easy Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[1].submitStats},
//             //       {label: "Overall Medium Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[2].submitStats},
//             //        {label: "Overall Hard Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[3].submitStats},
//             // ];
            
//        cardStatsContainer.innerHTML = cardsData
//   .map(data => `
//     <div class="card">
//       <h3>${data.label}</h3>
//       <p>${data.value}</p>
//     </div>
//   `)
//   .join("");

//     }
    


// // searchButton.addEventListener('click' , function(){
// //     const username = usernameInput.value;
// //     console.log("logging username" , username);
// //     if(validateUsername(username)){
// //         fetchUserDetails(username);
// //     }

// // })

// })


// hellloo




// document.addEventListener("DOMContentLoaded", function () {

//   const searchButton = document.getElementById("search-btn");
//   const usernameInput = document.getElementById("user-input");
//   const errorMsg = document.getElementById("error-msg");

//   const easyProgressCircle = document.querySelector(".easy-progress");
//   const mediumProgressCircle = document.querySelector(".medium-progress");
//   const hardProgressCircle = document.querySelector(".hard-progress");

//   const easyLabel = document.getElementById("easy-label");
//   const mediumLabel = document.getElementById("medium-label");
//   const hardLabel = document.getElementById("hard-label");

//   const cardStatsContainer = document.querySelector(".stats-cards");

//   // validate username
//   function validateUsername(username) {
//     if (username.trim() === "") {
//       alert("Username should not be empty");
//       return false;
//     }
//     const regex = /^[a-zA-Z0-9_-]{1,15}$/;
//     return regex.test(username);
//   }

//   // fetch user data
//   async function fetchUserDetails(username) {
//     errorMsg.textContent = "";
//     errorMsg.classList.remove("show");

//     try {
//       searchButton.textContent = "Searching...";
//       searchButton.disabled = true;

//       const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
//       const response = await fetch(url);

//       if (!response.ok) {
//         throw new Error("User not found");
//       }

//       const data = await response.json();
//       displayUserData(data);

//     } catch (error) {
//       errorMsg.textContent = "No data found";
//       errorMsg.classList.add("show");
//     } finally {
//       searchButton.textContent = "Search";
//       searchButton.disabled = false;
//     }
//   }

//   // update circular progress
//   function updateProgress(solved, total, label, circle) {
//     const percentage = (solved / total) * 100;
//     circle.style.setProperty("--progress-degree", `${percentage}%`);
//     label.textContent = `${solved}/${total}`;
//   }

//   // display user data
//   function displayUserData(data) {

//     updateProgress(data.easySolved, data.totalEasy, easyLabel, easyProgressCircle);
//     updateProgress(data.mediumSolved, data.totalMedium, mediumLabel, mediumProgressCircle);
//     updateProgress(data.hardSolved, data.totalHard, hardLabel, hardProgressCircle);

//     const cardsData = [
//       { label: "Total Solved", value: data.totalSolved },
//       { label: "Easy Solved", value: data.easySolved },
//       { label: "Medium Solved", value: data.mediumSolved },
//       { label: "Hard Solved", value: data.hardSolved }
//     ];

//     cardStatsContainer.innerHTML = cardsData
//       .map(item => `
//         <div class="card">
//           <h3>${item.label}</h3>
//           <p>${item.value}</p>
//         </div>
//       `)
//       .join("");
//   }

//   // button click
//   searchButton.addEventListener("click", function () {
//     const username = usernameInput.value.trim();
//     if (validateUsername(username)) {
//       fetchUserDetails(username);
//     }
//   });

// });


// vaibhavvvv
document.addEventListener("DOMContentLoaded", function () {

  const searchButton = document.getElementById("search-btn");
  const usernameInput = document.getElementById("user-input");
  const errorMsg = document.getElementById("error-msg");

  const easyProgressCircle = document.querySelector(".easy-progress");
  const mediumProgressCircle = document.querySelector(".medium-progress");
  const hardProgressCircle = document.querySelector(".hard-progress");

  const easyLabel = document.getElementById("easy-label");
  const mediumLabel = document.getElementById("medium-label");
  const hardLabel = document.getElementById("hard-label");

  const cardStatsContainer = document.querySelector(".stats-cards");

  /* -------------------- VALIDATION -------------------- */
  function validateUsername(username) {
    if (username.trim() === "") {
      showError("Username should not be empty");
      return false;
    }

    const regex = /^[a-zA-Z0-9_-]{1,15}$/;
    if (!regex.test(username)) {
      showError("Invalid username format");
      return false;
    }
    return true;
  }

  /* -------------------- ERROR HANDLING -------------------- */
  function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.add("show", "shake");
    setTimeout(() => errorMsg.classList.remove("shake"), 400);
  }

  function clearError() {
    errorMsg.textContent = "";
    errorMsg.classList.remove("show");
  }

  function clearUI() {
    [easyLabel, mediumLabel, hardLabel].forEach(l => l.textContent = "");
    cardStatsContainer.innerHTML = "";
    setProgress(easyProgressCircle, 0);
    setProgress(mediumProgressCircle, 0);
    setProgress(hardProgressCircle, 0);
  }

  /* -------------------- FETCH DATA -------------------- */
  async function fetchUserDetails(username) {
    clearError();

    try {
      searchButton.textContent = "Searching...";
      searchButton.disabled = true;

      const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
      const response = await fetch(url);
      const data = await response.json();

      // IMPORTANT: API returns 200 even when user not found
      if (data.status === "error") {
        throw new Error("User not found");
      }

      displayUserData(data);

    } catch (err) {
      showError("User not found or no data available");
      clearUI();
    } finally {
      searchButton.textContent = "Search";
      searchButton.disabled = false;
    }
  }

  /* -------------------- ANIMATED PROGRESS -------------------- */
  function setProgress(circle, percent) {
    circle.style.setProperty("--progress-degree", `${percent}%`);
  }

  function animateProgress(solved, total, label, circle) {
    const target = Math.round((solved / total) * 100);
    let current = 0;

    label.textContent = `0/${total}`;
    setProgress(circle, 0);

    const interval = setInterval(() => {
      current++;
      setProgress(circle, current);
      label.textContent = `${Math.round((current / 100) * solved)}/${total}`;
      if (current >= target) clearInterval(interval);
    }, 10);
  }

  /* -------------------- DISPLAY DATA -------------------- */
  function displayUserData(data) {

    animateProgress(data.easySolved, data.totalEasy, easyLabel, easyProgressCircle);
    animateProgress(data.mediumSolved, data.totalMedium, mediumLabel, mediumProgressCircle);
    animateProgress(data.hardSolved, data.totalHard, hardLabel, hardProgressCircle);

    const cardsData = [
      { label: "Total Solved", value: data.totalSolved },
      { label: "Easy Solved", value: data.easySolved },
      { label: "Medium Solved", value: data.mediumSolved },
      { label: "Hard Solved", value: data.hardSolved }
    ];

    cardStatsContainer.innerHTML = cardsData
      .map((item, i) => `
        <div class="card fade-in" style="animation-delay:${i * 0.1}s">
          <h3>${item.label}</h3>
          <p>${item.value}</p>
        </div>
      `)
      .join("");
  }

  /* -------------------- EVENTS -------------------- */
  searchButton.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    if (validateUsername(username)) {
      fetchUserDetails(username);
    }
  });

  // Enter key support
  usernameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchButton.click();
  });

});

