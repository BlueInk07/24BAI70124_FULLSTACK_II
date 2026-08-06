import StudentProfile from "./StudentProfile";
import useUser from "./useUser";

export default function CourseList() {

    const { setEnrolledCount } = useUser();

    function enroll() {
        setEnrolledCount((prev) => prev + 1);
    }

    return (
        <div>

            <h2>Course List</h2>
            <StudentProfile />
            <div>
                <h3>React Basics</h3>
                <p>₹999</p>
                <button onClick={enroll}>Enroll</button>
            </div>

            <hr />

            <div>
                <h3>Node.js Essentials</h3>
                <p>₹1199</p>
                <button onClick={enroll}>Enroll</button>
            </div>

            <hr />

            <div>
                <h3>UI/UX Design</h3>
                <p>₹799</p>
                <button onClick={enroll}>Enroll</button>
            </div>

        </div>
    );
}