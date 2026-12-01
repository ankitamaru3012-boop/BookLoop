
import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function MyRequests() {

    const [requests, setRequests] = useState([]);

    useEffect(() => {

        axios.get("http://localhost/BookLoop/backend/api/get_my_requests.php")
            .then((response) => {
                setRequests(response.data);
            })
            .catch((error) => {
                console.log("Error fetching requests:", error);
            });

    }, []);

    return (
        <div>
            <Header />

            <div className="container-fluid mt-4">
                <div className="row">

                    <div className="col-md-2 align-self-start">
                        <Sidebar />
                    </div>

                    <div className="col-md-10">

                        <h2>My Requests</h2>
                        <p>Track the books you have requested.</p>

                        {requests.length === 0 ? (
                            <p>You haven't sent any requests yet.</p>
                        ) : (

                            <div className="row g-4">

                                {requests.map((request) => (

                                    <div className="col-md-4" key={request.request_id}>

                                        <div className="card h-100 p-3">

                                            <h5>{request.title}</h5>

                                            <p>By {request.author}</p>

                                            <p>
                                                Type: {request.book_type}
                                            </p>

                                            <p>
                                                Price: {Number(request.price) === 0
                                                    ? "Free"
                                                    : `₹${request.price}`}
                                            </p>

                                            <p>
                                                Request Date: {request.created_at}
                                            </p>

                                            <p>
                                                Status: <strong>{request.request_status}</strong>
                                            </p>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>

                </div>
            </div>

            <Footer />
        </div>
    );
}

export default MyRequests;
