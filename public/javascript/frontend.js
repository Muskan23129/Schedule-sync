let url = "https://schedule-sync-l8vo.onrender.com";
let lecturetoaddjustlistdiv;
let Admin=document.getElementById("leaveopttext");
console.log(Admin);

function updateLeave(task, id) {
  // console.log(e.target.id);

  fetch(`${url}/dashboard/admin/updateStatus/${task}/${id}`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data.leave.status);

      let leavrequestdiv = document.getElementById(data.leave._id);
      let optdiv = leavrequestdiv.querySelector("#optdiv");
      optdiv.style.display = "none";
      leavrequestdiv.style.height = "10rem";
      let status = leavrequestdiv.querySelector("#status");
      status.innerText = data.leave.status;
    });
}
window.addEventListener("DOMContentLoaded", () => {
  let button = document.getElementById("applyleavebtn");
  let list;

  let timetabledata;
  let leaveLink = document.getElementById("leave");
  let aside = document.getElementsByTagName("aside")[0];
  let urlparams = new URLSearchParams(window.location.search);
  let maincontent = document.getElementById("maincontent");
  if(Admin&&Admin.innerText=="Approve leave"){
  getteacheradjustment();
}else{
  attachapproverequestbyteacher();
}
  if (timetabledata) {
    // console.log("data",timetabledata);
  }
  function toggle(e) {
    console.log(e.target);
  }
  function addGetDayLectureToAddjust() {
    let daytoadjust = document.getElementsByClassName("daytoadjust");

    Array.from(daytoadjust).forEach((leavediv) =>
      leavediv.addEventListener("change", (e) => {
        let id = e.target.selectedOptions[0].id;

        let lecturedivlisttoremove = document.getElementById(
          `lecturelist${id}`
        );
        let btn = e.target.parentNode.querySelector("button");
        let heading = e.target.parentNode.nextSibling;
        console.log(btn, heading);
        btn && btn.remove();
        heading && heading.remove();
        lecturedivlisttoremove && lecturedivlisttoremove.remove();
        fetch(
          `${url}/dashboard/admin/getdaylecturetoadjust/${id}/${e.target.value}`
        )
          .then((data) => data.json())
          .then((res) => {
            console.log(res);
            let leaveparent = leavediv.parentNode;
            const daysOfWeek = [
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ];
            if (res.useradjustmentdata.lectureList.length != 0) {
              let togglebtn = document.createElement("button");
              togglebtn.innerText = "Hide";
              togglebtn.classList.add("show");
              leaveparent.insertBefore(togglebtn, leavediv.nextElementSibling);
            }

            let heading = document.createElement("h1");
            heading.innerText =
              daysOfWeek[res.useradjustmentdata.lectureList[0].day];
            lecturetoaddjustlistdiv = document.createElement("div");
            lecturetoaddjustlistdiv.id = `lecturelist${id}`;
            lecturetoaddjustlistdiv.classList.add("lecturetoadjustlist");
            res.useradjustmentdata.lectureList.forEach((lecture) => {
              let lec=createadjustmentdiv(lecture);
              let parentdiv=document.createElement("div");
              parentdiv.appendChild(lec);
              if(lecture.data.data.adjustment){
              let div=createrequesttoadjustdiv(lecture.data.data.adjustment);
              parentdiv.appendChild(div);}
              lecturetoaddjustlistdiv.appendChild(parentdiv);
            //  createrequesttoadjustdiv();
            });
       
            console.log(
              leavediv.parentNode,
              leavediv.parentNode.parentNode,
              leavediv
            );
            //  let approveleavelist=document.getElementById("approveleavelist");
            let parentdiv = leavediv.parentNode.parentNode;
            parentdiv.insertBefore(heading, leavediv.parentNode.nextSibling);
            parentdiv.insertBefore(
              lecturetoaddjustlistdiv,
              heading.nextSibling
            );
            addadjustmentrequestbuttonhandler();
            heading.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        // console.log(e.target.value,id);
      })
    );
  }
  function createadjustmentdiv(lecture) {
    let selectTeacher;
    let notpossiblepara;
    let parentdiv=document.createElement("div");
    let div = document.createElement("div");
    div.classList.add("lecturetoadjust");
    div.id = lecture._id;
    let lecturenopara = document.createElement("p");
    lecturenopara.innerText = `lecture no:${lecture.lectureNo}`;
    let lectureSubPara = document.createElement("p");
    lectureSubPara.innerText = `Subject:${lecture.subject}`;
    let lectureRoomNo = document.createElement("p");
    lectureRoomNo.innerText = `Room no:${lecture.roomNo}`;
    if (lecture.data.data.teacher.length != 0) {
      selectTeacher = document.createElement("select");
      let defaultoption = document.createElement("option");
      defaultoption.textContent = "Select a teacher"; // or any placeholder text
      defaultoption.disabled = true;
      defaultoption.selected = true;
      defaultoption.hidden = true; // hides it from the dropdown options
      selectTeacher.appendChild(defaultoption);
      lecture.data.data.teacher.forEach((teacher) => {
        let option = document.createElement("option");
        option.value = teacher._id;
        option.innerText = teacher.username;
        selectTeacher.appendChild(option);
      });
    } else {
      notpossiblepara = document.createElement("p");
      notpossiblepara.innerText = "Not possible";
      notpossiblepara.style.color = "red";
      div.appendChild(notpossiblepara);
    }
    let button = document.createElement("button");
    button.classList.add("sendadjustrequestbtn");
    button.id = `sendadjustmentrequestbtn${lecture._id}`;
    button.innerText = "Send Request";
    div.appendChild(lecturenopara);
    div.appendChild(lectureSubPara);
    div.appendChild(lectureRoomNo);
    if (selectTeacher) {
      div.appendChild(selectTeacher);
      div.appendChild(button);
    } else {
      div.appendChild(notpossiblepara);
    }
    parentdiv.appendChild(div)
    return parentdiv;
    // lecturetoaddjustlistdiv.appendChild(parentdiv);
    // addadjustmentrequestbuttonhandler(e);
  }
  function addadjustmentrequestbuttonhandler(e) {
    console.log("i got run");
    let sendadjustmentrequesttoteacherdiv = document.querySelectorAll(
      ".sendadjustrequestbtn"
    );
    console.log(sendadjustmentrequesttoteacherdiv);
    sendadjustmentrequesttoteacherdiv.forEach((adjustmentdiv)=>{
      
      adjustmentdiv.addEventListener("click",(e)=>{
        console.log(e.target.parentNode.parentNode);
        let teacherid=e.target.parentNode.querySelector("select").value;
        
        let leaveid=e.target.parentNode.parentNode.parentNode.id;
        
        let lectureid=e.target.parentNode.id;
        leaveid=leaveid.replace("lecturelist","");
        let fromteacherid=document.querySelector("#addjustteacher").value;
        // console.log("adjustemnt",adjustmentselect)
        // console.log(teacher,leave,lecture);
        console.log("leaveid:", leaveid);
console.log("lectureid:", lectureid);
console.log("teacherid:", teacherid);
console.log("fromteacherid:", fromteacherid);
console.log(lectureid,teacherid,leaveid,fromteacherid);
        fetch(`${url}/dashboard/admin/adjustmentrequest/${leaveid}/${lectureid}/${teacherid}/${fromteacherid}`).then((res)=>res.json()).then((data)=>{
          console.log(data);
          if(!data.msg){
          let createddiv=createrequesttoadjustdiv(data);
          // e.target.parentNode.parentNode.style.height="16rem";
          // e.target.parentNode.parentNode.style.backgroundColor="red";
          e.target.parentNode.parentNode.insertBefore(createddiv,e.target.parentNode.nextSibling);}
        })
      })
    })
  }
  function createrequesttoadjustdiv(data){
    console.log("data here",data);
    let teacherdiv=document.createElement("div");
  
    let div=document.createElement("div");
    teacherdiv.style.width="10rem";
    teacherdiv.style.margin="1rem 0.5rem";
    teacherdiv.classList.add("teacher");
    let day=document.createElement("p");
    day.innerText=data.day;
    let lectureno=document.createElement("p");
    lectureno.innerText=`Lecture : ${data.lectureno}`;
    let status=document.createElement("p");
    status.innerText=data.status;
    status.classList.add("status")
    div.appendChild(day);
    div.appendChild(status);
    let from=document.createElement("p");
    from.innerText=`From ${data.from}`;
    let to=document.createElement("p");
    to.innerText=`To ${data.to}`;
        let subject=document.createElement("p");
    subject.innerText=`Subject ${data.subject}`;
    teacherdiv.appendChild(div);
    teacherdiv.appendChild(lectureno);
    teacherdiv.appendChild(from);
    teacherdiv.appendChild(to);
    teacherdiv.appendChild(subject);
    return teacherdiv;
  }
  //   if(maincontent){
  //   maincontent.addEventListener("click",(e)=>{

  // if(e.target.innerText=="Add Adjustment"){
  //   console.log(e.target.id);
  // fetch(`${url}/dashboard/admin/adjustment/${e.target.id}`).then((res)=>res.text()).then((data)=>maincontent.innerHTML=data)
  // }
  //   })
  // }
  // function addAdjustmenthandler(){
  // let addAdjbtn=document.querySelectorAll(".addadjustment");
  // if(addAdjbtn){
  //   addAdjbtn.forEach((addbtn)=>{
  // addbtn.addEventListener("click",(e)=>{
  //   console.log(e.target.id);
  //   let id=e.target.id.replace("addadjustment","");
  //   console.log(id);
  //   fetch(`${url}/dashboard/admin/adjustment/${id}`).then((res)=>res.text()).then((data)=>{
  //     let div=document.getElementById("leaveshow");
  // div.innerHTML=data;
  //     })
  //   })
  //   })

  // }
  // }
  // getteacheradjustment();
  // addAdjustmenthandler();
  function getteacheradjustment() {
    let addjustteacher = document.getElementById("addjustteacher");
    addjustteacher.addEventListener("change", (e) => {
      // console.log(e.target.value);
      console.log("admin handler run 0ne")
      fetch(`${url}/dashboard/admin/getuserleaverequest/${e.target.value}`)
        .then((res) => res.text())
        .then((data) => {
          let div = document.getElementById("leaveshow");
          div.innerHTML = data;
          // addAdjustmenthandler();
          addGetDayLectureToAddjust();
        });
    });
  }
  function getCalendarPage() {
    return fetch(`${url}/dashboard/calendar`)
      .then((res) => res.text())
      .then((data) => {
        maincontent.innerHTML = data;
        attachSearchEventHandler();
        // attachAddTimeTableEventHandler();
      });
  }
  if (aside) {
    aside.addEventListener("click", (e) => {
      e.preventDefault();
      if (e.target.closest("#leave")) {
        let text = document.getElementById("leaveopttext");
        console.log(e.target.closest("#leave"));
        path =
          text.innerText === "Apply leave"
            ? "/dashboard/teacher/applyLeave"
            : "/dashboard/admin/approveleave";

        // let leavediv = e.target.closest("#leave");
        // let atag = leavediv.getElementsByTagName("a")[0];
        // let href = atag.getAttribute("href");
        fetch(`${url}${path}`)
          .then((res) => res.text())
          .then((data) => {
            maincontent.innerHTML = data;
            if (text.innerText === "Apply leave") attachApplyLeaveFormHandler();
          });
        // console.log(atag.getAttribute("href"))
      }
      if (e.target.closest("#dashboard")) {
        fetch(`${url}/dashboard`)
          .then((res) => res.text())
          .then((data) => {
            maincontent.innerHTML = data;
            // attachSearchEventHandler();
            if(Admin.innerText=="Approve leave"){
              
            getteacheradjustment();}else{
            attachapproverequestbyteacher();
            }
           
            // attachAddTimeTableEventHandler();
          });
      }

      if (e.target.closest("#calender")) {
        console.log(e.target.closest("#calender"));
        let admin = document.getElementById("leave");
        let text = admin.querySelector("#leaveopttext").innerText;
        console.log(text);
        if (text == "Apply leave") {
          getCalendarData();
        } else {
          getCalendarPage();
        }
      }
    });
  }
  // showmsg();
  addevent();
  function showmsg(msg = null) {
    const msgDiv = document.getElementById("msg");

    if (msgDiv) {
      if (msg != null) {
        let text = document.getElementById("text");
        text.innerText = msg;
      }
      msgDiv.style.display = "flex";
    }
    addevent();
  }
  function addevent() {
    const msgDiv = document.getElementById("msg");
    setTimeout(() => {
      if (msgDiv) msgDiv.style.display = "none";
    }, 3000);
    let btn = document.getElementById("cross");
    if (btn) {
      btn.addEventListener("click", () => {
        const msgDiv = document.getElementById("msg");
        msgDiv.style.display = "none";
      });
    }
  }
  function attachApplyLeaveFormHandler() {
    list = document.getElementById("listitem");
    let form = document.getElementById("applyleaveform");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        console.log("apply leave button clicked");

        const formdata = new FormData(form);
        const submitData = {};
        submitData.teachername = formdata.get("teachername");
        submitData.reason = formdata.get("reason");
        submitData.to = formdata.get("to");
        submitData.from = formdata.get("from");
        submitData.courseCode = formdata.get("courseCode");
        submitData.subject = formdata.get("subject");
        let from = new Date(submitData.from);
        let today = new Date();
        today = today.setHours(0, 0, 0, 0);
        // console.log(submitData.from>submitData.to,submitData.from<submitData.to);
        if (submitData.from > submitData.to) {
          showmsg(
            "Not valid leave application from data should be less to data"
          );
        }
        if (from < today) {
          showmsg("Can not apply leave for past days");
        } else {
          fetch("http://localhost:3000/dashboard/teacher/applyLeave", {
            headers: {
              "Content-Type": "application/json",
            },
            method: "POST",

            body: JSON.stringify(submitData),
          })
            .then((res) => {
              return res.json();
            })
            .then((data) => {
              // console.log(data);
              if (data.msg) showmsg(data.msg);
              if (data.leave) {
                creatediv(data.leave);
              }
            });
        }
      });
    }
  }

  function creatediv(leave) {
    let div = document.createElement("div");
    div.classList.add("list");
    div.id = leave._id;
    let teachername = document.createElement("p");
    teachername.innerHTML = `<b>Name:</b>${leave.teachername}`;
    let reason = document.createElement("p");
    reason.innerHTML = `<b>Reason:</b> ${leave.reason}`;
    let from = document.createElement("p");
    from.innerHTML = `<b>From:</b>${leave.to}`;
    let to = document.createElement("p");
    to.innerHTML = `<b>To:</b> ${leave.from}`;
    let subject = document.createElement("p");
    subject.innerHTML = `<b>Subject:</b> ${leave.subject}`;
    let courseCode = document.createElement("p");
    courseCode.innerHTML = `<b>courseCode:</b> ${leave.courseCode}`;
    let status = document.createElement("p");
    status.innerText = "Status:Pending";

    div.append(teachername, reason, from, to, subject, courseCode, status);
    list.appendChild(div);
  }
  function getCalendarData(user = null) {
    fetch(`${url}/dashboard/calendardata/?user=${user}`)
      .then((res) => res.text())
      .then((res) => {
        console.log(res);

        maincontent.innerHTML = res;
        // searchbtn.value=user;
        attachSearchEventHandler();
        attachAddTimeTableEventHandler();
      });
  }
  function attachSearchEventHandler() {
    // console.log("i got run");
    let search = document.getElementById("search");
    // let maincontent=document.getElementById("maincontent");
    if (search) {
      search.addEventListener("change", (e) => {
        // console.log(e.target.value);
        // if(e.key=="Enter"){
        // searchbtn=document.getElementById("search");
        //  console.log(e.target.value);
        getCalendarData(search.value);

        //  window.location.href=`${url}/dashboard/calendar/timetable?user=${e.target.value}`;

        // }
      });
    }
  }
  function addUploadTimeTablehandler() {
    console.log("form upoad applied");
    let uploadtimetable = document.getElementsByClassName("uploadtimetable")[0];
    if (uploadtimetable) {
      uploadtimetable.addEventListener("submit", (e) => {
        e.preventDefault();
        let id = e.target.id;
        console.log(e.target.id, "btn");
        let formdata = new FormData(uploadtimetable);
        let data = {
          teacher: id,
          day: formdata.get("day"),
          lectureno: formdata.get("Lecture"),
          subject: formdata.get("Subject"),
          roomno: formdata.get("roomnumber"),
        };
        console.log(e.target.id);
        fetch(`${url}/dashboard/admin/timetable/postform`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("from backend", data);
            // return getCalendarPage().then(() => data);
            // // localStorage.setItem("lecturedata",JSON.stringify(data.lec));
            // window.location.href=`${url}/dashboard/admin/calendardata?user=${data.username}`;
            if (data.user) getCalendarData(data.user);
            // if(data.msg){
            //   window.location.href=`${url}/admin/timetable/getform/?msg=${data.msg}`
            //   // showmsg(data.msg);
            // }
          });
        // .then((data) => {
        //   console.log(data);
        //   let table = document.getElementsByClassName("table")[0];
        //   let subject = table.querySelector(
        //     `#subject${data.lec.day}${data.lec.lectureNo}`
        //   );
        //   subject.innerText = data.lec.subject;
        //   let roomNo = table.querySelector(
        //     `#roomno${data.lec.day}${data.lec.lectureNo}`
        //   );
        //   roomNo.innerText = data.lec.roomNo;
        // });
        // console.log(data);
      });
    }
  }
  function attachAddTimeTableEventHandler() {
    let addTimeTable = document.getElementsByClassName("addTimeTable")[0];

    if (addTimeTable) {
      addTimeTable.addEventListener("click", (e) => {
        console.log("add event applied", e.target.id);
        fetch(`${url}/dashboard/admin/timetable/getform/?id=${e.target.id}`)
          .then((data) => data.text())
          .then((data) => {
            // console.log(data);

            maincontent.innerHTML = data;
console.log("one");
            addUploadTimeTablehandler();
           
            // attachAddTimeTableEventHandler();
            // attachSearchEventHandler();
          });
        // console.log("add button clicked",urlparams.get("user"),"inputdata");
        // window.location.href=`${url}/dashboard/admin/timetable/getform/?user=${urlparams.get("user")}`;
      });
    }
  }
});
// if(leaveLink){
//   leaveLink.addEventListener("click",(e)=>{
//     e.preventDefault();
//     console.log(e.target);
//   })
// }
function attachapproverequestbyteacher(){
  console.log("i got run button p")
  let teacherlist=document.querySelectorAll(".teacher");
  console.log("teacher",teacherlist);
  teacherlist.forEach((teacherdiv)=>{
    teacherdiv.addEventListener("click",(e)=>{
    if(e.target.innerText==="Accept"){
      path=`dashboard/teacher/leaverequest/accept/${e.target.parentNode.parentNode.id}`
    }else{
      path=`dashboard/teacher/leaverequest/reject/${e.target.parentNode.parentNode.id}`;
    }
    // console.log(path,e.target.parentNode);
    fetch(`${url}/${path}`).then((res)=>{
      return res.json();
    }).then((res)=>{
      console.log(res.data.status);
      if(res.data.status=="reject"){
        let div=document.getElementById(res.data._id);
        console.log(div)
        div.remove();
      }
    })
    })
  })
}