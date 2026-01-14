import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Clock, Users, Heart, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { ethers } from "ethers";
import { CAMPAIGN_ABI, CHAIN_ID, CHAIN_NAME, isCorrectNetwork, getTxUrl } from "@/config/contracts";

interface Campaign {
  id: string;
  address: string;
  title: string;
  description: string;
  category: string;
  goalAmount: number;
  currentAmount: number;
  deadline: Date;
  creator: string;
  backers: number;
  image?: string;
}

interface CampaignCardProps {
  campaign: Campaign;
}

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    education: "hsl(var(--category-education))",
    health: "hsl(var(--category-health))",
    business: "hsl(var(--category-business))",
    market: "hsl(var(--category-market))",
    tech: "hsl(var(--category-tech))",
    other: "hsl(var(--category-other))",
  };
  return colors[category.toLowerCase()] || colors.other;
};

export const CampaignCard = ({ campaign }: CampaignCardProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [donationAmount, setDonationAmount] = useState("");
  const [isDonating, setIsDonating] = useState(false);
  const [showDonateForm, setShowDonateForm] = useState(false);
  
  const progress = (campaign.currentAmount / campaign.goalAmount) * 100;
  const daysLeft = Math.ceil(
    (campaign.deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  const handleDonate = async () => {
    if (!donationAmount || parseFloat(donationAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid donation amount",
        variant: "destructive",
      });
      return;
    }

    setIsDonating(true);

    try {
      // Check if MetaMask is installed
      if (!window.ethereum) {
        toast({
          title: "MetaMask Not Found",
          description: "Please install MetaMask to donate",
          variant: "destructive",
        });
        setIsDonating(false);
        return;
      }

      // Request account access
      await window.ethereum.request({ method: "eth_requestAccounts" });

      // Create provider and signer
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      // Ensure correct network (Polygon Amoy)
      const network = await provider.getNetwork();
      if (!isCorrectNetwork(Number(network.chainId))) {
        toast({
          title: "Wrong Network",
          description: `Please switch MetaMask to ${CHAIN_NAME} (chain ID ${CHAIN_ID}).`,
          variant: "destructive",
        });
        setIsDonating(false);
        return;
      }

      // Create campaign contract instance
      const campaignContract = new ethers.Contract(
        campaign.address,
        CAMPAIGN_ABI,
        signer
      );

      // Convert donation amount to Wei
      const donationWei = ethers.parseEther(donationAmount);

      toast({
        title: "Processing Donation...",
        description: "Please confirm the transaction in MetaMask",
      });

      // Call donate function with POL value
      const tx = await campaignContract.donate({ value: donationWei });

      toast({
        title: "Transaction Submitted",
        description: "Waiting for confirmation...",
      });

      // Wait for transaction to be mined
      const receipt = await tx.wait();

      toast({
        title: "Donation Successful!",
        description: `Thank you for donating ${donationAmount} POL!`,
        action: (
          <a
            href={getTxUrl(receipt.hash)}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            View Transaction
          </a>
        ),
      });

      setDonationAmount("");
      setShowDonateForm(false);
    } catch (error: any) {
      console.error("Error donating:", error);
      
      let errorMessage = "Failed to donate";
      if (error.code === "ACTION_REJECTED") {
        errorMessage = "Transaction was rejected";
      } else if (error.message) {
        errorMessage = error.message;
      }

      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsDonating(false);
    }
  };

  return (
    <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_-10px_hsl(var(--primary)/0.3)]">
      <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
        {campaign.image ? (
          <img src={campaign.image} alt={campaign.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-primary/30">
            {campaign.title.charAt(0)}
          </div>
        )}
        <Badge
          className="absolute top-4 right-4"
          style={{
            backgroundColor: getCategoryColor(campaign.category),
            color: "hsl(var(--foreground))",
          }}
        >
          {campaign.category}
        </Badge>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-1">
            {campaign.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {campaign.description}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold text-foreground">
              {campaign.currentAmount.toFixed(2)} / {campaign.goalAmount} POL
            </span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="text-sm font-medium text-primary">
            {progress.toFixed(1)}% funded
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{daysLeft > 0 ? `${daysLeft} days left` : "Ended"}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{campaign.backers} backers</span>
          </div>
        </div>

        {showDonateForm ? (
          <div className="space-y-3 pt-2 border-t border-border/50">
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Amount in POL"
                value={donationAmount}
                onChange={(e) => setDonationAmount(e.target.value)}
                className="bg-background"
                min="0.001"
                step="0.001"
              />
              <Button
                onClick={handleDonate}
                disabled={isDonating}
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
              >
                {isDonating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Heart className="h-4 w-4" />}
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="w-full"
              onClick={() => setShowDonateForm(false)}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => navigate(`/campaign/${campaign.id}`)}
            >
              View Details
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity gap-2"
              onClick={() => setShowDonateForm(true)}
              disabled={daysLeft <= 0}
            >
              <Heart className="h-4 w-4" />
              Donate
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};
