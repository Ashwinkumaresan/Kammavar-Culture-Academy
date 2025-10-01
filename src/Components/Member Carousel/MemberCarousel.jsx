import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

const members = [
    { sub: "Sunchar", name: "Vivekanandan Palanisamy", designation: "President", photo: "/public/m7.jpg" },
    { sub: "Namburar", name: "A. P. M. Udayakuamr", designation: "Vice President", photo: "/public/m3.jpg" },
    { sub: "Marthar", name: "Dr. S. Karthik", designation: "General Secretary", photo: "/public/m2.jpg" },
    { sub: "Uppalar", name: "S. Sampathkumar", designation: "Secretary", photo: "/public/m1.jpg" },
    { sub: "Musuunar", name: "G. Ramdass", designation: "Joint Secretary", photo: "/public/m6.jpg" },
    { sub: "Musunnar", name: "T. MuthuKrishnan", designation: "Treasurer", photo: "/public/m4.jpg" },
    { sub: "Gorijillar", name: "K. Boopathy", designation: "Trustee", photo: "/public/m5.jpg" },
];

export default function MemberCarousel() {
    const [index, setIndex] = useState(0);
    const scrollRef = useRef(null);

    // Auto slide every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % members.length);

            // scroll effect
            if (scrollRef.current) {
                scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });

                // loop back when at end
                if (
                    scrollRef.current.scrollLeft + scrollRef.current.offsetWidth >=
                    scrollRef.current.scrollWidth - 10
                ) {
                    setTimeout(() => {
                        scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
                    }, 500);
                }
            }
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const getMember = (pos) => members[(index + pos + members.length) % members.length];

    return (
        <div className="container text-center">
            <motion.div
                ref={scrollRef}
                className="d-flex flex-wrap justify-content-center align-items-center gap-3 w-100 overflow-auto pb-3"
                style={{
                    scrollSnapType: "x mandatory",
                    scrollbarWidth: "none", // Firefox
                    msOverflowStyle: "none", // IE
                }}
                whileTap={{ cursor: "grabbing" }}
            >
                {/* Left side card */}
                <motion.div
                    key={getMember(-1).name}
                    initial={{ opacity: 0, x: -50, scale: 0.8 }}
                    animate={{ opacity: 0.6, x: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="blur border border-2 p-4 shadow-sm text-center d-none d-md-block flex-shrink-0"
                    style={{ width: "14rem", scrollSnapAlign: "center" }}
                >
                    <div >
                        <img
                            src={getMember(-1).photo}
                            alt={getMember(-1).name}
                            className="rounded-circle mb-2"
                            style={{ width: "150px", height: "150px", objectFit: "cover" }}
                        />
                        <div className="my-3">
                            <h6 className="mb-0 fs-6 text-light">{getMember(-1).sub}</h6>
                            <h6 className="mb-0 fs-5 fw-bold text-light">{getMember(-1).name}</h6>
                            <small className="text-light">{getMember(-1).designation}</small>
                        </div>
                    </div>
                </motion.div>

                {/* Center card */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={getMember(0).name}
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -50 }}
                        transition={{ duration: 0.6 }}
                        className="blur py-4 shadow-lg border border-4 text-center flex-shrink-0 border-2"
                        style={{ width: "18rem", scrollSnapAlign: "center" }}
                    >
                        <div>
                            <img
                                src={getMember(0).photo}
                                alt={getMember(0).name}
                                className="rounded-circle mb-3"
                                style={{ width: "250px", height: "250px", objectFit: "cover" }}
                            />
                            <h6 className="mb-0 fs-6 text-light">{getMember(-1).sub}</h6>
                            <h5 className="mb-0 fs-4 fw-bold text-light">{getMember(-1).name}</h5>
                            <p className="text-light">{getMember(-1).designation}</p>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Right side card */}
                <motion.div
                    key={getMember(1).name}
                    initial={{ opacity: 0, x: 50, scale: 0.8 }}
                    animate={{ opacity: 0.6, x: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="blur border border-2 p-4 shadow-sm text-center d-none d-md-block flex-shrink-0"
                    style={{ width: "14rem", scrollSnapAlign: "center" }}
                >
                    <div >
                        <img
                            src={getMember(1).photo}
                            alt={getMember(1).name}
                            className="rounded-circle mb-2"
                            style={{ width: "150px", height: "140px", objectFit: "cover" }}
                        />
                        <div className="my-3">
                            <h6 className="mb-0 fs-6 text-light">{getMember(1).sub}</h6>
                            <h6 className="mb-0 fs-5 fw-bold text-light">{getMember(1).name}</h6>
                            <small className="text-light">{getMember(1).designation}</small>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}
