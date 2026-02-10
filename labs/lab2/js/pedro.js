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
        
            function displayGrade(grades){
                let text = " ";
                for (let i=0; i < grades.length; i++){
                    if(grades[i] === null){
                        text += "-";
                    }else{
                        text += grades[i];
                    }
                    if (i < grades.length - 1){
                        text +=", ";
                    }
                }
                return text;
            }

            const assignments = [82, 71, null];
            const exams = [65, 92];
            const quizzes = [88, 64];
        
            const avgAssign = averageGrade(assignments);
            const avgExam = averageGrade(exams);
            const avgQuiz = averageGrade(quizzes);

            const assignWeight = Math.round(avgAssign*0.30);
            const examWeight = Math.round(avgExam*0.50);
            const quizWeight = Math.round(avgQuiz*0.20);

            const body = document.getElementById("pedro");

            body.innerHTML = `
            <tr>
            <td>Assignments (3)</td>
            <td>${displayGrade(assignments)}</td>
            <td>${avgAssign}</td>
            <td>30%</td>
            <td>${assignWeight}</td>
            </tr>
            <tr>
            <td>Quizzes (2)</td>
            <td>${displayGrade(quizzes)}</td>
            <td>${avgQuiz}</td>
            <td>20%</td>
            <td>${quizWeight}</td>
            </tr>
            <tr>
            <td>Exams (2)</td>
            <td>${displayGrade(exams)}</td>
            <td>${avgExam}</td>
            <td>50%</td>
            <td>${examWeight}</td>
            </tr>
            `;

