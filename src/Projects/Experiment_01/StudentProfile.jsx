// export default function StudentProfile({ user }) {

//     return (

//         <div>

//             <h2>Student Profile</h2>

//             <p>Name : {user.name}</p>

//             <p>Email : {user.email}</p>

//             <p>Program : {user.program}</p>

//         </div>

//     );

// }



import useUser from "./useUser";

export default function StudentProfile() {

    const { user } = useUser();

    return (
        <div>
            <h2>Student Profile</h2>

            <p>Name : {user.name}</p>
            <p>Email : {user.email}</p>
            <p>Program : {user.program}</p>
        </div>
    );
}