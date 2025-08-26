import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card.jsx";
import { Label } from "../components/ui/label.jsx";
import { Input } from "../components/ui/input.jsx";
import { Button } from "../components/ui/button.jsx";

export default function DriverAuth(){
  const { signin, signup } = useAuth();
  const nav = useNavigate();
  const [mode, setMode] = useState("signin");
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    try{
      if(mode==="signin") { signin("driver", data.email, data.password); }
      else { signup("driver", { email: data.email, password: data.password, name: data.name, online:false }); }
      nav("/driver/dashboard");
    }catch(e){ alert(e.message); }
    reset();
  };

  return (
    <Card>
      <CardHeader><CardTitle>Driver {mode==="signin"?"Sign in":"Sign up"}</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          {mode==="signup" && (<div><Label>Name</Label><Input {...register("name",{required:true})} placeholder="Your name" /></div>)}
          <div><Label>Email</Label><Input type="email" {...register("email",{required:true})} placeholder="you@example.com" /></div>
          <div><Label>Password</Label><Input type="password" {...register("password",{required:true})} /></div>
          <div className="flex gap-2">
            <Button type="submit">{mode==="signin"?"Sign in":"Create account"}</Button>
            <Button type="button" variant="outline" onClick={()=>setMode(m=>m==="signin"?"signup":"signin")}>
              Switch to {mode==="signin"?"Sign up":"Sign in"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
