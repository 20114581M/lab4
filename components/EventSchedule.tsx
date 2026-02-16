import '../src/App.css'
import EachStudentMappedIdividually from '../components/RegisteredStudents'
function EventSchedule(){
   
    const listOfEventandSchedules = [ 
        ["Tech Symposium","UB Gym","John Doe",<EachStudentMappedIdividually/>], 
        ["Leadership Seminar","f110","Mary Palmer",<EachStudentMappedIdividually/>] ,
        ["SportFest","f112","Erica Doe",<EachStudentMappedIdividually/>] 
    ]
    return(
        <>
            {listOfEventandSchedules.map((individualList)=>(                        
                     
                <div className='eventDetailsContainer'>
                    {
                        individualList.map((eachListsDetails,index)=>(
                            (index == 0 
                                ? <h1 className='eachEventDetails'>Event: {eachListsDetails}</h1>
                                : index == 1 
                                    ? <h1 className='eachEventDetails'>Venue: {eachListsDetails}</h1>
                                    : index == 2
                                    ?<h1 className='eachEventDetails'>Organizer: {eachListsDetails}</h1>
                                        : index == 3
                                        ?<h1 className='eachEventDetails'>Registered: {eachListsDetails}</h1>
                                        :""
                            )
                        ))  
                    }
                </div>                              
                
            ))}
        </>
    )
}
export default EventSchedule