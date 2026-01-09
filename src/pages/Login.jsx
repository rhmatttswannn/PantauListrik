import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Zap } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        
          <div className="electric-border w-[380px]">
              {/* sparks */}
  <span className="spark spark-1" />
  <span className="spark spark-2" />
  <span className="spark spark-3" />

  <Card className="bg-transparent text-white shadow-2xl rounded-2xl electric-content">
          <CardContent className="p-8 space-y-6">
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 rounded-xl bg-green-500/20">
                <Zap className="text-green-400" size={32} />
              </div>
              <h1 className="text-2xl font-semibold">PantauListrik</h1>
              <p className="text-sm text-gray-400">
                Smart Energy Monitoring
              </p>
            </div>

            <div className="space-y-4">
              <Input placeholder="Email" />
              <Input type="password" placeholder="Password" />
            </div>

            <Button className="w-full bg-green-500 hover:bg-green-600 text-black">
              Login Dashboard
            </Button>
          </CardContent>
        </Card>
        </div>
      </motion.div>
    </div>
  );
}
