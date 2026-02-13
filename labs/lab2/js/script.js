    const studentNames = [
        "Alice", "Pedro", "Jeff", "Laura", "John", "David", "Peter", "Bob"
    ];

    const courseGrades = [
        [89, 79, 94, 88],
        [80, 91, 63, 78],
        [90, 82, null,86],
        [80, 92, 71, 64],
        [31, 54, 26, 42],
        [77, null,65,90],
        [70, 62, 76, 82],
        [85, 88, 90, 84]
    ];

    function averageGrade(grades){
        let sum = 0;
        let n = 0;

        for(let i=0; i < grades.length;i++){
            if(grades[i] !== null){
            sum += grades[i];
            n++; 
            }
        }
            if(n === 0){
                return 0;
            }
            return Math.round(sum/n);
        }
     //   The regular Dalhousie University grading structure is used in this letter grade mapping.
    function getGradeLetter(avgGrade){
        if (avgGrade >= 90) {
            return "A+";   
        }else if(avgGrade >= 85){
            return "A";
        }else if(avgGrade >= 80){
            return "A-";
        }else if(avgGrade >= 77){
            return "B+";
        }else if(avgGrade >= 73){
            return "B";
        }else if(avgGrade >= 70){
            return "B-";
        }else if(avgGrade >= 65){
            return "C+";
        }else if(avgGrade >= 60){
            return "C";
        }else if(avgGrade >= 55){
            return "C-";
        }else if(avgGrade >= 50){
            return "D";
        }else{
            return "F";
        }
        
        }
        const body = document.getElementById("gradebook-body");
        let rows = " ";

        for( let i = 0; i < studentNames.length; i++){
            const avg = averageGrade(courseGrades[i]);
            const letter = getGradeLetter(avg);

            console.log(studentNames[i], courseGrades[i], avg, letter);

            let name = studentNames[i];
            if (name === "Alice" || name === "Pedro" || name === "Jeff" ){
                name =`<a href="${name.toLowerCase()}.html">${name}</a>`;
            }

            rows += `
            <tr>
            <td>${name}</td>
            <td>${courseGrades[i][0] ?? "-"}</td>
            <td>${courseGrades[i][1] ?? "-"}</td>
            <td>${courseGrades[i][2] ?? "-"}</td>
            <td>${courseGrades[i][3] ?? "-"}</td>
            <td>${avg}</td>
            <td>${letter}</td>
            </tr>
            `;
        }

        body.innerHTML = rows;
    

