import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Wrapper from "../components/Wrapper";
import Navbar from "../components/Navbar";

function Services() {
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState("Hair");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const API = "https://mira-s-studio.onrender.com";

  useEffect(() => {
    fetch(`${API}/services`)
      .then(res => res.json())
      .then(data => {
        let finalData = Array.isArray(data) ? data : [];

        setServices(finalData);
        filterServices(finalData, category, search);
        setLoading(false);
      })
      .catch(() => {
        setServices([]);
        setFiltered([]);
        setLoading(false);
      });
  }, []);

  const filterServices = (data, cat, text) => {
    let filteredData = data.filter(
      s => s.category?.toLowerCase() === cat.toLowerCase()
    );

    if (text) {
      filteredData = filteredData.filter(s =>
        s.name?.toLowerCase().includes(text.toLowerCase())
      );
    }

    setFiltered(filteredData);
    setCurrentPage(1); // ✅ reset page
  };

  useEffect(() => {
    filterServices(services, category, search);
  }, [category, search, services]);

  // ✅ PAGINATION LOGIC
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  return (
    <Wrapper>
      <Navbar active="Services" />

      <div style={styles.header}>Services</div>

      {/* Search */}
      <div style={styles.searchBox}>
        <input
          placeholder="Select Service"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
        <button style={styles.searchBtn}>Search</button>
      </div>

      {/* Categories */}
      <div style={styles.categoryBox}>
        {["Hair", "Skin", "Nailart", "Makeup"].map(cat => (
          <button
            key={cat}
            style={{
              ...styles.catBtn,
              background: category === cat ? "#cbb6e3" : "#e6dbf5"
            }}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Services */}
      <div style={styles.card}>
        <h5 style={{ textAlign: "center" }}>{category} Services</h5>

        {loading ? (
          <p>Loading...</p>
        ) : currentItems.length === 0 ? (
          <p>No services found</p>
        ) : (
          currentItems.map((s, i) => (
            <div
              key={i}
              style={styles.serviceItem}
              onClick={() =>
                navigate(`/service-detail/${encodeURIComponent(s.name)}`)
              }
            >
              {s.name}
            </div>
          ))
        )}

        {/* ✅ PAGINATION BUTTONS */}
        <div style={styles.pagination}>
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            Prev
          </button>

          <span> Page {currentPage} of {totalPages} </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </Wrapper>
  );
}

const styles = {
  header: {
    background: "#e6dbf5",
    padding: "10px",
    textAlign: "center",
    borderRadius: "12px",
    marginTop: "10px"
  },
  searchBox: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "none"
  },
  searchBtn: {
    padding: "10px",
    borderRadius: "10px",
    background: "#cbb6e3",
    border: "none"
  },
  categoryBox: {
    display: "flex",
    marginTop: "10px"
  },
  catBtn: {
    flex: 1,
    margin: "5px",
    padding: "8px",
    borderRadius: "10px",
    border: "none"
  },
  card: {
    background: "#e6dbf5",
    padding: "15px",
    borderRadius: "15px",
    marginTop: "10px"
  },
  serviceItem: {
    background: "#fff",
    padding: "10px",
    margin: "5px 0",
    borderRadius: "10px",
    textAlign: "center",
    cursor: "pointer"
  },
  pagination: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px"
  }
};

export default Services;