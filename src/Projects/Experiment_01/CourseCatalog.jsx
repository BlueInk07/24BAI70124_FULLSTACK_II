import CourseList from "./CourseList";

export default function CourseCatalog({ user }) {

    return (

        <div>

            <h2>Course Catalog</h2>

            {/* <CourseList user={user} /> */}
            <CourseList />

        </div>

    );

}