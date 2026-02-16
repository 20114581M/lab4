import '../src/App.css'
import ArrayOfEvents from '../components/EventSchedule'


function listOfEvents() {

    return(
        <>
            <h1 className='SubHeader'>List of Events</h1>
            <div className='ParentEventDiv'><ArrayOfEvents/></div>
        </>
    )
}
export default listOfEvents