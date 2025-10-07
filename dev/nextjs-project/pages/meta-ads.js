import React, { useState, useEffect } from 'react';

const MetaAds = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const response = await fetch('/api/meta-ads');
        const data = await response.json();
        if (response.ok) {
          setCampaigns(data);
        } else {
          console.error(data.error);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  return (
    <div>
      <h1>Meta Ads Analysis</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {campaigns.map((campaign, index) => (
            <li key={index}>
              <strong>{campaign.name}</strong> - {campaign.objective} ({campaign.status})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MetaAds;