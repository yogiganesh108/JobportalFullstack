import React, { useState, useEffect } from 'react';
import { callApi } from '../api';
import './../assets/css/JobPostings.css';


function JobPosting() {
    const [id, setId] = useState("");
    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [location, setLocation] = useState("");
    const [jobtype, setJobtype] = useState("");
    const [salary, setSalary] = useState("");
    const [description, setDescription] = useState("");
    const [jobsList, setJobsList] = useState([]);

    useEffect(() => {
        callApi("GET", "http://localhost:8080/jobs/read", "", readResponse);
    }, []);

    const readResponse = (response) => {
        if (response.includes("404::")) {
            alert(response.split("::")[1]);
            return;
        }
        let data = JSON.parse(response);
        setJobsList(data);
    };

    const showpopup = (headings) => {
        let h = document.getElementById("heading");
        h.textContent = headings;
        document.getElementById("jppopup").style.display = "block";
    };

    const closepopup = () => {
        document.getElementById("jppopup").style.display = "none";
        setId("");
        setTitle("");
        setCompany("");
        setLocation("");
        setJobtype("");
        setSalary("");
        setDescription("");
    };

    const loadInputChange = (event) => {
        const { name, value } = event.target;
        switch (name) {
            case 'title': setTitle(value); break;
            case 'company': setCompany(value); break;
            case 'location': setLocation(value); break;
            case 'jobtype': setJobtype(value); break;
            case 'salary': setSalary(value); break;
            case 'description': setDescription(value); break;
            default: break;
        }
    };

    const saveData = () => {
        const data = JSON.stringify({ id, title, company, location, jobtype, salary, description });
        if (id === "")
            callApi("POST", "http://localhost:8080/jobs/createjobs", data, saveResponse);
        else
            callApi("PUT", "http://localhost:8080/jobs/update", data, saveResponse);
    };

    const saveResponse = (res) => {
        let resData = res.split("::");
        alert(resData[1]);
        callApi("GET", "http://localhost:8080/jobs/read", "", readResponse);
        closepopup();
    };

    const updateData = (id) => {
        callApi("GET", "http://localhost:8080/jobs/getdata/" + id, "", updateResponse);
    };

    const updateResponse = (res) => {
        if (res.includes("404::")) {
            alert(res.split("::")[1]);
            return;
        }

        let data = JSON.parse(res);
        setId(data.id);
        setTitle(data.title);
        setCompany(data.company);
        setLocation(data.location);
        setJobtype(data.jobtype);
        setSalary(data.salary);
        setDescription(data.description);

        showpopup("EDIT JOB DETAIL");
    };

    const deleteData = (id) => {
        let res = window.confirm('Click "OK" to Delete this JOB');
        if (!res) return;
        callApi("DELETE", "http://localhost:8080/jobs/delete/" + id, "", saveResponse);
    };

    return (
        <div className='jpcontainer'>
            <div id='jppopup' className='popup'>
                <div className='popupwindow'>
                    <div className='popupheader'>
                        <label id='heading'>CREATE NEW JOB</label>
                        <span onClick={closepopup}>&times;</span>
                    </div>
                    <div className='popupcontent'>
                        <label>Job Title</label>
                        <input type='text' name='title' value={title} onChange={loadInputChange} />
                        <label>Company Name</label>
                        <input type='text' name='company' value={company} onChange={loadInputChange} />
                        <label>Location</label>
                        <input type='text' name='location' value={location} onChange={loadInputChange} />
                        <label>Job Type</label>
                        <select name='jobtype' value={jobtype} onChange={loadInputChange}>
                            <option value="0"></option>
                            <option value="1">Full-time</option>
                            <option value="2">Part-time</option>
                        </select>
                        <label>Salary</label>
                        <input type='text' name='salary' value={salary} onChange={loadInputChange} />
                        <label>Job Description</label>
                        <textarea rows="5" name='description' value={description} onChange={loadInputChange}></textarea>
                        <button onClick={saveData}>Save</button>
                    </div>
                    <div className='popupfooter'></div>
                </div>
            </div>

            <div className='header'>
                <label>All Jobs</label>
            </div>
            <div className='content'>
                {jobsList.map((row) => (
                    <div className='result' key={row.id}>
                        <div className='div1'>
                            <label>{row.title}</label>
                            <span>{row.salary}</span>
                            <img src="/delete.png" alt="Delete" onClick={() => deleteData(row.id)} />
                            <img src="/edit.png" alt="Edit" onClick={() => updateData(row.id)} />
                        </div>
                        <div className='div2'>
                            {row.company} | {row.location} | {row.jobtype === "1" ? "Full-Time" : "Part-Time"}
                        </div>
                        <div className='div3'>
                            {row.description}
                        </div>
                    </div>
                ))}
            </div>
            <div className='footer'>
                <button onClick={() => showpopup("CREATE NEW JOB")}>Add New Job</button>
            </div>
        </div>
    );
}

export default JobPosting;
