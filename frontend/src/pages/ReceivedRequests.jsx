
import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function ReceivedRequests() {

    const [requests, setRequests] = useState([]);

    function getRequests() {
        axios.get("http://localhost/BookLoop/backend/api/get_received_requests.php")
            .then((response) => {
                setRequests(response.data);
            })
            .catch((error) => {
                console.log("Error fetching requests:", error);
            });
    }

    useEffect(() => {
        getRequests();
    }, []);

    function handleStatus(request_id, status) {

        const formData = new FormData();
        formData.append("request_id", request_id);
        formData.append("status", status);

        axios.post(
            "http://localhost/BookLoop/backend/api/update_request_status.php",
            formData
        )
        .then((response) => {
            alert(response.data.message);

            if (response.data.success) {
                getRequests();
            }
        })
        .catch((error) => {
            console.log(error);
            alert("Something went wrong.");
        });
    }

    return (
        <div>
            <Header />

            <div className="container-fluid mt-4">
                <div className="row">

                    <div className="col-md-2">
                        <Sidebar />
                    </div>

                    <div className="col-md-10">
                        <h2>Received Requests</h2>
                        <p>Manage requests for your listed books.</p>

                        {requests.length === 0 ? (
                            <p>No requests received yet.</p>
                        ) : (

                            <div className="row g-4">

                                {requests.map((request) => (

                                    <div className="col-md-4" key={request.request_id}>
                                        <div className="card p-3 h-100">

                                            <h5>{request.title}</h5>

                                            <p>Requested by: {request.requester_name}</p>
                                            <p>Email: {request.requester_email}</p>
                                            <p>Type: {request.book_type}</p>

                                            <p>
                                                Status: <strong>{request.request_status}</strong>
                                            </p>

                                            {request.request_status === "Pending" && (
                                                <div className="d-flex gap-2">
                                                    <button
                                                        className="btn btn-success"
                                                        onClick={() => handleStatus(request.request_id, "Accepted")}
                                                    >
                                                        Accept
                                                    </button>

                                                    <button
                                                        className="btn btn-danger"
                                                        onClick={() => handleStatus(request.request_id, "Rejected")}
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}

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

export default ReceivedRequests;
