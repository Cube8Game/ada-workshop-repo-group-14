import { useState } from "react";


const getDomain = (enquiry) => {
  const value = enquiry.trim();
  if (!value) return "";
  return value;
};

const CustomerSearch = () => {
  const [enquiry, setEnquiry] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = async (event) => {
    event.preventDefault();
    const domain = getDomain(enquiry);

    if (!domain) {
      setResult({
        website: enquiry.trim(),
        status: "Invalid",
        detail: "Enter a valid website address.",
      });
      return;
    } else {
      try {
        const response = await fetch(
          `http://localhost:8080/?q=${encodeURIComponent(domain)}`
        );

        const data = await response.json();
        const trust = Number(data.result?.trust);

        if (trust === 1) {
          setResult({
            website: enquiry.trim(),
            status: "Very trustworthy",
            detail: "This website uses reliable sources and is validated by third parties.",
          });

        } else if (trust === 2) {
          setResult({
            website: enquiry.trim(),
            status: "Unknown",
            detail: "We cannot determine the reliability of this website without more information.",
          });

        } else if (trust === 3) {
          setResult({
            website: enquiry.trim(),
            status: "Untrustworthy",
            detail: "This URL is untrustworthy. Do not take any information obtained from here at face value.",
          });

        } else {
          setResult({
            website: enquiry.trim(),
            status: "Invalid",
            detail: "Error.",
          });
        }

      } catch (error) {
        console.error("API request failed:", error);
      }
    }
  };

  return (
    <div className="table-wrapper">
      <h2>Website Credibility Check</h2>
      <p>Enter a website address to check it against the credited-source.</p>
      <form onSubmit={handleCheck}>
        <fieldset>
          <legend>Website enquiry</legend>
          <label htmlFor="website-enquiry">Website</label>
          <input
            id="website-enquiry"
            type="text"
            placeholder="Enter a website address"
            value={enquiry}
            onChange={(event) => setEnquiry(event.target.value)}
          />
          <button type="submit">Check website</button>
        </fieldset>
      </form>

      {result && (
        <table className="styled-table" style={{ marginTop: "1rem" }}>
          <thead>
            <tr>
              <th>Website</th>
              <th>Result</th>
              <th>Credibility check</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{result.website}</td>
              <td>{result.status}</td>
              <td>{result.detail}</td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CustomerSearch;
