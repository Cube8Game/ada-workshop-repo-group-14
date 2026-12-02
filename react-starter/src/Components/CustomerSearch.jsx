import { useState } from "react";


const getDomain = (enquiry) => {
  const value = enquiry.trim();
  if (!value) return "";

  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    return url.hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
};

const CustomerSearch = () => {
  const [enquiry, setEnquiry] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = (event) => {
    event.preventDefault();
    const domain = getDomain(enquiry);

    if (!domain) {
      setResult({
        website: enquiry.trim(),
        status: "Invalid",
        detail: "Enter a valid website address.",
      });
      return;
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
