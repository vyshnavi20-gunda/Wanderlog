import Navbar from "../components/Layout/Navbar";
import BucketListItems from "../components/BucketList/BucketListItems";

export default function BucketListPage() {
    const countries =
        JSON.parse(localStorage.getItem("bucket")) || [];

    return (
        <div>
            <Navbar />

            <h1>My Bucket List</h1>

            <BucketListItems countries={countries} />
        </div>
    );
}