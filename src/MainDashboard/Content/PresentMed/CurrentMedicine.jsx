import React, { useEffect, useState, useRef } from "react";
import { auth, db } from "../../../Firebase/Firebase";
import { doc, onSnapshot, updateDoc } from "firebase/firestore";
import "./currentmed.css";

const CurrentMedicine = () => {
  const [nextMedicine, setNextMedicine] = useState(null);
  const [mainCountdown, setMainCountdown] = useState("00:00:00");
  const [isTimeOver, setIsTimeOver] = useState(false);
  const [postTimeLeft, setPostTimeLeft] = useState("10:00");
  const [status, setStatus] = useState(null);
  const [selected, setSelected] = useState(""); // "yes" | "no"
  const mainTimerRef = useRef(null);
  const postTimerRef = useRef(null);

  // -------- Firestore listener --------
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;
    const userDocRef = doc(db, "users", user.uid);

    const unsub = onSnapshot(userDocRef, (docSnap) => {
      if (!docSnap.exists()) {
        setNextMedicine(null);
        return;
      }
      const data = docSnap.data();
      let meds = data.medicines || [];

      meds = meds.map((m) =>
        typeof m === "string"
          ? { name: m, time: "--:--" }
          : { name: m.name || "Unknown", time: m.time || "--:--" }
      );

      const valid = meds.filter((m) => m.time && m.time.includes(":"));
      valid.sort((a, b) => (a.time > b.time ? 1 : -1));

      if (valid.length === 0) {
        setNextMedicine(null);
        return;
      }

      const now = new Date();
      const nowMinutes = now.getHours() * 60 + now.getMinutes();
      const upcoming = valid.find((m) => {
        const [h, mm] = m.time.split(":").map(Number);
        const medMinutes = h * 60 + mm;
        return medMinutes > nowMinutes;
      });

      setNextMedicine(upcoming || null);
      setStatus(null);
      setSelected("");
      setIsTimeOver(false);
      setPostTimeLeft("10:00");
      setMainCountdown("00:00:00");
      clearInterval(mainTimerRef.current);
      clearInterval(postTimerRef.current);
    });

    return () => unsub();
  }, []);

  // -------- Main countdown --------
  useEffect(() => {
    clearInterval(mainTimerRef.current);
    setIsTimeOver(false);
    if (!nextMedicine || !nextMedicine.time || status === "taken" || status === "not_taken") {
      setMainCountdown("00:00:00");
      return;
    }

    const tick = () => {
      const now = new Date();
      const [h, m] = nextMedicine.time.split(":").map(Number);
      const target = new Date();
      target.setHours(h, m, 0, 0);
      const diff = target - now;

      if (diff <= 0) {
        setMainCountdown("00:00:00");
        setIsTimeOver(true);
        clearInterval(mainTimerRef.current);
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
      const seconds = String(totalSeconds % 60).padStart(2, "0");
      setMainCountdown(`${hours}:${minutes}:${seconds}`);
    };

    tick();
    mainTimerRef.current = setInterval(tick, 1000);
    return () => clearInterval(mainTimerRef.current);
  }, [nextMedicine, status]);

  // -------- Post 10-min countdown --------
  useEffect(() => {
    clearInterval(postTimerRef.current);
    if (!isTimeOver || status) return;

    let secondsLeft = 10 * 60;
    setPostTimeLeft(formatMMSS(secondsLeft));

    postTimerRef.current = setInterval(() => {
      secondsLeft -= 1;
      setPostTimeLeft(formatMMSS(secondsLeft));

      if (secondsLeft <= 0) {
        clearInterval(postTimerRef.current);
        autoMarkNotTaken();
      }
    }, 1000);

    return () => clearInterval(postTimerRef.current);
  }, [isTimeOver, status]);

  // -------- Helpers --------
  function formatMMSS(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  const writeStatusToFirestore = async (st) => {
    const user = auth.currentUser;
    if (!user || !nextMedicine) return;
    const userDocRef = doc(db, "users", user.uid);

    try {
      await updateDoc(userDocRef, {
        lastTaken: {
          name: nextMedicine.name,
          scheduledTime: nextMedicine.time,
          status: st,
          at: new Date().toISOString(),
        },
      });
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  // -------- Actions --------
  const handleRadioChange = async (value) => {
    setSelected(value);

    if (value === "yes") {
      clearInterval(mainTimerRef.current);
      clearInterval(postTimerRef.current);
      setStatus("taken");
      setIsTimeOver(false);
      await writeStatusToFirestore("taken");
    } else if (value === "no") {
      // No → do not stop timer; wait till countdown reaches zero and 10-min starts
      setStatus(null);
    }
  };

  const autoMarkNotTaken = async () => {
    setStatus("not_taken");
    await writeStatusToFirestore("not_taken");
  };

  // -------- Show/hide logic --------
  const showCard = (() => {
    if (!nextMedicine || !nextMedicine.time) return false;
    const now = new Date();
    const [h, m] = nextMedicine.time.split(":").map(Number);
    const medTime = new Date();
    medTime.setHours(h, m, 0, 0);
    const diffMinutes = (medTime - now) / (1000 * 60);
    return diffMinutes > 0 && diffMinutes <= 60;
  })();

  return (
    <div className="next-medicine-card">
      {showCard ? (
        <>
          <div className="medicine-text">
            Your next medicine is{" "}
            <span className="medicine-name">"{nextMedicine.name}"</span>
          </div>

          {status === "taken" ? (
            <div className="taken-message">✅ Marked as taken</div>
          ) : status === "not_taken" ? (
            <div className="not-taken-message">❌ Marked as not taken</div>
          ) : isTimeOver ? (
            <>
              <div className="warning-text">⏰ Time's up! Take it now.</div>
              <div className="post-timer" style={{ color: "red", fontSize: 28 }}>
                {postTimeLeft}
              </div>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    value="yes"
                    checked={selected === "yes"}
                    onChange={() => handleRadioChange("yes")}
                  />
                  Yes
                </label>
                <label style={{ marginLeft: "1rem" }}>
                  <input
                    type="radio"
                    value="no"
                    checked={selected === "no"}
                    onChange={() => handleRadioChange("no")}
                  />
                  No
                </label>
              </div>
            </>
          ) : (
            <>
              <div className="time-left" style={{ fontSize: 28 }}>{mainCountdown}</div>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    value="yes"
                    checked={selected === "yes"}
                    onChange={() => handleRadioChange("yes")}
                  />
                  Yes
                </label>
                <label style={{ marginLeft: "1rem" }}>
                  <input
                    type="radio"
                    value="no"
                    checked={selected === "no"}
                    onChange={() => handleRadioChange("no")}
                  />
                  No
                </label>
              </div>
            </>
          )}
        </>
      ) : (
        <div className="medicine-text">No medicine in the next hour 🕒</div>
      )}
    </div>
  );
};

export default CurrentMedicine;
