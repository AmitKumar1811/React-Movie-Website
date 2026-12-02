import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import "../assests/Css/TicketBooking.css";
import { saveBookedTicket } from "../utils/userProfile";

const DATES = ["Today", "Tomorrow", "Fri, Dec 4", "Sat, Dec 5"];
const SHOWTIMES = ["10:30 AM", "01:45 PM", "05:15 PM", "08:30 PM", "11:15 PM"];
const CINEMAS = [
  "PVR ICON: Phoenix Palladium",
  "PVR Director's Cut: Ambience Mall",
  "PVR IMAX: Select Citywalk",
];

const ROWS = [
  { label: "A", tier: "Recliner", price: 580, seats: 8 },
  { label: "B", tier: "Executive", price: 350, seats: 10 },
  { label: "C", tier: "Executive", price: 350, seats: 10 },
  { label: "D", tier: "Regular", price: 220, seats: 10 },
  { label: "E", tier: "Regular", price: 220, seats: 10 },
];

const OCCUPIED = new Set(["A3", "A4", "B5", "B6", "C2", "D7", "D8"]);

const TicketBookingModal = ({ movie }) => {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(1);
  const [cinema, setCinema] = useState(CINEMAS[0]);
  const [date, setDate] = useState(DATES[0]);
  const [time, setTime] = useState(SHOWTIMES[2]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookingId] = useState(
    () => `PVR-${Math.floor(100000 + Math.random() * 900000)}`
  );

  const resetAndClose = () => {
    setShow(false);
    setStep(1);
    setSelectedSeats([]);
  };

  const toggleSeat = (seatId, price) => {
    if (OCCUPIED.has(seatId)) return;
    setSelectedSeats((prev) => {
      const exists = prev.find((s) => s.id === seatId);
      if (exists) return prev.filter((s) => s.id !== seatId);
      return [...prev, { id: seatId, price }];
    });
  };

  const totalAmount = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const movieTitle =
    movie?.original_title || movie?.title || "Selected Movie";

  return (
    <>
      <button
        type="button"
        className="btn-glass"
        onClick={() => setShow(true)}
      >
        <i className="fa-solid fa-ticket"></i> Book Tickets
      </button>

      <Modal
        show={show}
        onHide={resetAndClose}
        size="lg"
        centered
        className="pvr-booking-modal"
      >
        <div className="booking-shell">
          <div className="booking-header">
            <div>
              <span className="booking-kicker">PVR CINEMAS • E-TICKET</span>
              <h4 className="booking-title">{movieTitle}</h4>
            </div>
            <button
              type="button"
              className="trailer-close-btn"
              onClick={resetAndClose}
              aria-label="Close booking"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div className="booking-steps-bar">
            <span className={step >= 1 ? "active" : ""}>1. Showtime</span>
            <span className={step >= 2 ? "active" : ""}>2. Seats</span>
            <span className={step >= 3 ? "active" : ""}>3. Ticket</span>
          </div>

          {step === 1 && (
            <div className="booking-body">
              <div className="booking-group">
                <label>Select Cinema</label>
                <div className="booking-pills">
                  {CINEMAS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`booking-pill ${cinema === c ? "selected" : ""}`}
                      onClick={() => setCinema(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="booking-group">
                <label>Select Date</label>
                <div className="booking-pills">
                  {DATES.map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={`booking-pill ${date === d ? "selected" : ""}`}
                      onClick={() => setDate(d)}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="booking-group">
                <label>Select Showtime</label>
                <div className="booking-pills">
                  {SHOWTIMES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`booking-pill ${time === t ? "selected" : ""}`}
                      onClick={() => setTime(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="booking-footer">
                <button
                  type="button"
                  className="btn-netflix"
                  onClick={() => setStep(2)}
                >
                  Select Seats <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="booking-body">
              <div className="cinema-screen">SCREEN THIS WAY</div>

              <div className="seat-map">
                {ROWS.map((row) => (
                  <div className="seat-row" key={row.label}>
                    <span className="seat-row-label">
                      {row.label} <small>₹{row.price}</small>
                    </span>
                    <div className="seat-row-items">
                      {[...Array(row.seats)].map((_, idx) => {
                        const seatId = `${row.label}${idx + 1}`;
                        const isOccupied = OCCUPIED.has(seatId);
                        const isSelected = selectedSeats.some(
                          (s) => s.id === seatId
                        );
                        return (
                          <button
                            key={seatId}
                            type="button"
                            disabled={isOccupied}
                            onClick={() => toggleSeat(seatId, row.price)}
                            className={`seat-btn ${
                              isOccupied
                                ? "occupied"
                                : isSelected
                                ? "selected"
                                : ""
                            }`}
                            title={`${seatId} (${row.tier} - ₹${row.price})`}
                          >
                            {idx + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="seat-legend">
                <span>
                  <i className="legend-box available" /> Available
                </span>
                <span>
                  <i className="legend-box selected" /> Selected
                </span>
                <span>
                  <i className="legend-box occupied" /> Sold
                </span>
              </div>

              <div className="booking-footer">
                <button
                  type="button"
                  className="btn-glass"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <div className="booking-total">
                  <span>
                    {selectedSeats.length} Seat(s) •{" "}
                    <strong>₹{totalAmount}</strong>
                  </span>
                  <button
                    type="button"
                    className="btn-netflix"
                    disabled={selectedSeats.length === 0}
                    onClick={() => {
                      saveBookedTicket({
                        bookingId,
                        movieTitle,
                        cinema,
                        date,
                        time,
                        seats: selectedSeats.map((s) => s.id),
                        totalAmount,
                      });
                      setStep(3);
                    }}
                  >
                    Confirm & Pay
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="booking-body booking-ticket-confirm">
              <div className="ticket-qr-box">
                <svg viewBox="0 0 100 100" className="ticket-qr-svg">
                  <rect width="100" height="100" fill="#ffffff" rx="6" />
                  <rect x="10" y="10" width="25" height="25" fill="#0a0c12" />
                  <rect x="15" y="15" width="15" height="15" fill="#ffffff" />
                  <rect x="19" y="19" width="7" height="7" fill="#0a0c12" />
                  <rect x="65" y="10" width="25" height="25" fill="#0a0c12" />
                  <rect x="70" y="15" width="15" height="15" fill="#ffffff" />
                  <rect x="74" y="19" width="7" height="7" fill="#0a0c12" />
                  <rect x="10" y="65" width="25" height="25" fill="#0a0c12" />
                  <rect x="15" y="70" width="15" height="15" fill="#ffffff" />
                  <rect x="19" y="74" width="7" height="7" fill="#0a0c12" />
                  <rect x="44" y="14" width="12" height="12" fill="#0a0c12" />
                  <rect x="44" y="34" width="14" height="14" fill="#0a0c12" />
                  <rect x="64" y="44" width="22" height="12" fill="#0a0c12" />
                  <rect x="42" y="60" width="18" height="14" fill="#0a0c12" />
                  <rect x="68" y="68" width="18" height="18" fill="#0a0c12" />
                </svg>
              </div>
              <span className="ticket-confirmed-badge">
                <i className="fa-solid fa-circle-check"></i> BOOKING CONFIRMED
              </span>
              <h4>{movieTitle}</h4>
              <p className="ticket-meta">
                {cinema} • {date} at {time}
              </p>
              <p className="ticket-seats">
                Seats: <strong>{selectedSeats.map((s) => s.id).join(", ")}</strong>{" "}
                • Total Paid: <strong>₹{totalAmount}</strong>
              </p>
              <p className="ticket-id">Booking ID: {bookingId}</p>
              <button
                type="button"
                className="btn-netflix"
                onClick={resetAndClose}
              >
                Done
              </button>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
};

export default TicketBookingModal;
