let table = document.getElementById("subjectTable");

// ADD 4 DEFAULT ROWS
for(let i=0;i<4;i++) addRow();

/* Add Row */
function addRow(){
    let row = table.insertRow();
    row.innerHTML = `
        <td><input placeholder="Course Name"></td>
        <td><input type="number" placeholder="Marks"></td>
        <td><input type="number" placeholder="Credit Hrs"></td>
        <td><button class="btn" onclick="deleteRow(this)">Delete</button></td>
    `;
}

function deleteRow(btn){
    btn.parentNode.parentNode.remove();
}

/* GPA Formula */
function getGP(m){
    if(m>=85) return 4.0;
    if(m>=80) return 3.67;
    if(m>=75) return 3.33;
    if(m>=71) return 3.00;
    if(m>=68) return 2.67;
    if(m>=64) return 2.33;
    if(m>=61) return 2.00;
    if(m>=58) return 1.67;
    if(m>=55) return 1.33;
    if(m>=50) return 1.00;
    return 0.00;
}

function getGrade(m){
    if(m>=85) return "A";
    if(m>=80) return "A-";
    if(m>=75) return "B+";
    if(m>=71) return "B";
    if(m>=68) return "B-";
    if(m>=64) return "C+";
    if(m>=61) return "C";
    if(m>=58) return "C-";
    if(m>=55) return "D+";
    if(m>=50) return "D";
    return "F";
}

/* CALCULATE GPA */
function calculateGPA(){
    let rows = table.rows;
    let html = `
        <h3>Complete Result</h3>
        <table>
        <tr>
            <th>Course</th>
            <th>Marks</th>
            <th>Grade</th>
            <th>GP</th>
            <th>CrHr</th>
        </tr>
    `;

    let totalQ = 0, totalCr = 0;

    for(let i=1;i<rows.length;i++){
        let c = rows[i].cells[0].children[0].value || "Course "+i;
        let m = parseFloat(rows[i].cells[1].children[0].value);
        let cr = parseFloat(rows[i].cells[2].children[0].value);

        if(isNaN(m) || isNaN(cr)){
            alert("Fill all fields");
            return;
        }

        let gp = getGP(m);
        let grade = getGrade(m);

        totalQ += gp * cr;
        totalCr += cr;

        html += `
            <tr>
                <td>${c}</td>
                <td>${m}</td>
                <td>${grade}</td>
                <td>${gp.toFixed(2)}</td>
                <td>${cr}</td>
            </tr>
        `;
    }

    let gpa = (totalQ / totalCr).toFixed(2);

    html += `</table><h2>Overall GPA: ${gpa}</h2>`;

    document.getElementById("resultBox").innerHTML = html;

    drawCircle(gpa);
}

/* CIRCLE CHART */
function drawCircle(gpa){
    let canvas = document.getElementById("circleChart");
    let ctx = canvas.getContext("2d");

    ctx.clearRect(0,0,220,220);

    let color="#ff4d4d";
    if(gpa>=3.5) color="#00ff99";
    else if(gpa>=3) color="#ffff66";
    else if(gpa>=2) color="#ffa500";

    ctx.beginPath();
    ctx.arc(110,110,90,0,2*Math.PI);
    ctx.fillStyle="#1e1e1e";
    ctx.fill();

    let end = (gpa/4)*2*Math.PI - Math.PI/2;
    ctx.beginPath();
    ctx.arc(110,110,90,-Math.PI/2,end);
    ctx.lineWidth=15;
    ctx.strokeStyle=color;
    ctx.stroke();

    ctx.fillStyle="#fff";
    ctx.font="20px Arial";
    ctx.textAlign="center";
    ctx.textBaseline="middle";
    ctx.fillText("GPA "+gpa,110,110);
}

/* DOWNLOAD PDF */
async function downloadPDF(){
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p","mm","a4");

    await html2canvas(document.getElementById("captureArea"))
    .then(canvas=>{
        let img = canvas.toDataURL("image/png");
        pdf.addImage(img,"PNG",5,5,200,0);
    });

    pdf.save("GPA_Result.pdf");
}

/* DOWNLOAD PNG */
function downloadPNG(){
    html2canvas(document.getElementById("captureArea")).then(canvas=>{
        let a=document.createElement("a");
        a.download="GPA_Result.png";
        a.href=canvas.toDataURL();
        a.click();
    });
}
