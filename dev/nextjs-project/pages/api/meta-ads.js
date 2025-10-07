import { FacebookAdsApi, AdAccount } from 'facebook-nodejs-business-sdk';

export default async function handler(req, res) {
  const accessToken = 'YOUR_ACCESS_TOKEN';
  const adAccountId = 'YOUR_AD_ACCOUNT_ID';

  try {
    const api = FacebookAdsApi.init(accessToken);
    const account = new AdAccount(adAccountId);

    const campaigns = await account.getCampaigns([
      'name',
      'objective',
      'status',
    ]);

    const campaignData = campaigns.map((campaign) => ({
      name: campaign.name,
      objective: campaign.objective,
      status: campaign.status,
    }));

    res.status(200).json(campaignData);
  } catch (error) {
    console.error('Error fetching Meta Ads data:', error);
    res.status(500).json({ error: 'Failed to fetch Meta Ads data' });
  }
}