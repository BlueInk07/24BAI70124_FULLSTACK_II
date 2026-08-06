// export default function Navbar() {

//     return (
//         <div>
//             <h2>Navbar</h2>
//         </div>
//     );

// }
import useUser from "./useUser";

export default function Navbar() {

    const { user, enrolledCount } = useUser();

    return (
        <div>
            <h2>Welcome, {user.name}</h2>

            <p>Enrolled : {enrolledCount} Courses</p>
        </div>
    );
}