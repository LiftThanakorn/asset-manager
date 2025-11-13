'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { supabase } from '@/lib/supabaseClient';
import { toast } from 'sonner';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignUp = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password });
    setLoading(false);

    if (error) {
      toast.error('สมัครล้มเหลว', { description: error.message });
    } else {
      toast.success('สมัครสำเร็จ! กรุณาเข้าสู่ระบบ');
      router.push('/auth/signin');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">สมัครสมาชิก</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>อีเมล</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
            />
          </div>
          <div>
            <Label>รหัสผ่าน (6 ตัวขึ้นไป)</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button onClick={handleSignUp} disabled={loading} className="w-full">
            {loading ? 'กำลังสมัคร...' : 'สมัครสมาชิก'}
          </Button>
          <p className="text-center text-sm">
            มีบัญชีแล้ว?{' '}
            <a href="/auth/signin" className="text-blue-600 hover:underline">
              เข้าสู่ระบบ
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}