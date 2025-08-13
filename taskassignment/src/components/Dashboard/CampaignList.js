import React from 'react';
import { formatNumber, formatDate } from '../../utils/helpers';


const CampaignList = ({ campaigns = [], loading, onEdit, onDelete }) => {
  return (
    <div className="campaign-list-container">
      <h2 className="campaign-list-title">Campaigns</h2>
      {loading ? (
        <div className="campaign-list-loading">Loading campaigns...</div>
      ) : campaigns.length === 0 ? (
        <div className="campaign-list-empty">No campaigns found.</div>
      ) : (
        <div className="campaign-list-table-wrapper">
          <table className="campaign-table">
            <thead>
              <tr>
                <th className="campaign-table-header">Name</th>
                <th className="campaign-table-header">Date</th>
                <th className="campaign-table-header">Impressions</th>
                <th className="campaign-table-header">Clicks</th>
                <th className="campaign-table-header">Conversions</th>

              </tr>
            </thead>
            <tbody className="campaign-table-body">
              {campaigns.map((c) => (
                <tr className="campaign-table-row" key={c.id || c.campaign_name + c.date}>
                  <td className="campaign-table-cell">{c.campaign_name}</td>
                  <td className="campaign-table-cell">{formatDate(c.date)}</td>
                  <td className="campaign-table-cell">{formatNumber(c.impressions)}</td>
                  <td className="campaign-table-cell">{formatNumber(c.clicks)}</td>
                  <td className="campaign-table-cell">{formatNumber(c.conversions)}</td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CampaignList;
