import Right from "@/assets/right";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useGetPrice } from "@/hooks/pricing.hook";

const Plan = () => {
  const { pricedata } = useGetPrice();
  const subscriptionplans = pricedata?.subscription_plans || [];

  return (
    <div className="py-20 bg-gradient-to-r from-[#103570] to-blue-600">
      <div className="container text-start">
        {/* Section Title */}
        <h2 className="text-[#FDE9A1] text-lg font-medium uppercase tracking-wide">
          Pricing Plan
        </h2>
        <h1 className="text-white text-4xl sm:text-5xl font-semibold leading-tight mt-2">
          Design Solutions for Every Budget
        </h1>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
          {subscriptionplans.map((plan, index) => (
            <Card
              key={plan.id}
              className="p-8 rounded-2xl transition-transform transform hover:scale-105 bg-transparent border-0"
            >
              {/* Card Header */}
              <CardHeader className="relative">
                <CardTitle className="text-2xl font-semibold text-white">
                  <div className="flex gap-2 items-center">
                    {plan.name}
                    {plan.is_recommended && (
                      <Badge className="bg-[#FDE9A1] rounded-full py-1 text-black">
                        Recommended
                      </Badge>
                    )}
                  </div>
                </CardTitle>
                <CardDescription className="mt-4">
                  <p className="text-5xl font-bold text-white">
                    ${plan.price}
                    <span className="text-lg font-normal text-white">
                      {" "}
                      / {plan.billing_interval}
                    </span>
                  </p>
                </CardDescription>
              </CardHeader>

              {/* Card Content */}
              <CardContent className="mt-6">
                <ul className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 text-white"
                    >
                      <Right className="text-white w-5 h-5" />
                      <p className="text-lg text-[#ccc]">{feature}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>

              {/* Card Footer */}
              <CardFooter className="mt-6">
                <Button
                  variant="outline"
                  className="border border-primary text-primary rounded-full px-6 py-3 w-full font-medium transition-all bg-[#FCE38A] hover:bg-primary hover:text-white"
                >
                  Choose Your Plan
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Plan;
