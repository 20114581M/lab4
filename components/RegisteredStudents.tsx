import '../src/App.css'

function RegisteredStudents(){
    const ListOfStudentPerEvent = [ 
        ["Juan Luna","Jose Rizal","Emillio Jacinto",], 
        ["Ryan Smith","Jose Park","Emillio Dennice",] ,
        ["Emillio Jacinto","Ryan Smith","Edwin Doe"] 
    ]

    return(
        <>
            {ListOfStudentPerEvent.map((eachlistOfStudent)=>(
                <div>
                    {
                        eachlistOfStudent.map((individualStudent)=>(
                            <h1 className='eachStudentDetails'>{individualStudent}</h1>
                        ))
                    }
                </div>
            ))}
        </>
    )
}

export default RegisteredStudents