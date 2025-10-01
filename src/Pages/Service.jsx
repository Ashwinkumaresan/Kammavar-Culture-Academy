import React, { useState } from 'react';

const servicesData = [
    {
        id: 1,
        title: "Educational Services",
        description: "This is about educational content based",
        image: "./Service_1.png"
    },
    {
        id: 2,
        title: "Spiritual Based Services",
        description: "This is about spiritual content based",
        image: "./Service_1.png"
    }
];

export const Service = () => {
    const [selectedService, setSelectedService] = useState(null);

    return (
        <div className="px-2" style={{
            backgroundImage: 'url("./Our Services.png")',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            color: "white",
            width: "100vw",
            height: "100vh",
            overflowY: "scroll"
        }}>
            <div className="container py-5">
                <div className='m-5'>
                    <h2 className='text-center fw-bold'>Our Service</h2>
                    <p className='text-center'>Rooted in Dharma. Rising with Courage. Remembering the Sacrifice.</p>
                </div>

                {servicesData.map(service => (
                    <div key={service.id} className="row p-3 py-4 blur rounded mt-5">
                        <div className="col-12">
                            <img className="w-100 rounded" src={service.image} alt={service.title} />
                        </div>
                        <div className="col-12">
                            <div className='p-3 rounded mt-3 blur_inside'>
                                <h4>{service.title}</h4>
                                <p>{service.description}</p>
                                <button 
                                    className='w-100 btn btn-primary' 
                                    onClick={() => setSelectedService(service)}
                                >
                                    View More
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Bootstrap Modal */}
                <div className={`modal fade ${selectedService ? 'show d-block' : ''}`} tabIndex="-1" role="dialog" style={{backgroundColor: selectedService ? 'rgba(0, 0, 0, 0.7)' : ''}}>
                    <div className="modal-dialog modal-dialog-centered modal-lg" role="document">
                        <div className="modal-content" style={{backgroundColor:"#7A4C14"}} >
                            <div className="modal-header">
                                <h5 className="modal-title">{selectedService?.title}</h5>
                                {/* <button type="button" className="btn-close"  onClick={() => setSelectedService(null)}></button> */}
                            </div>
                            <div className="modal-body text-center">
                                <img className="img-fluid rounded mb-3" src={selectedService?.image} alt={selectedService?.title} />
                                <p>{selectedService?.description}</p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="w-100 btn btn-outline-light" onClick={() => setSelectedService(null)}>Close</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};
