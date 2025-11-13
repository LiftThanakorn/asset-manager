'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { supabase } from '@/lib/supabaseClient';
import { toast } from 'sonner';

export default function AddAsset() {
  const [form, setForm] = useState({
    name: '',
    value: '',
    location: '',
    insurance_expiry: '',
  });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('assets').insert([{
      ...form,
      value: parseFloat(form.value) || null,
      status: 'active',
    }]);

    if (error) {
      toast.error('เพิ่มล้มเหลว', { description: error.message });
    } else {
      toast.success('เพิ่มทรัพย์สินสำเร็จ!');
      router.push('/dashboard');
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <Card className="p-6">
        <h1 className="text-xl font-bold mb-6">เพิ่มทรัพย์สินใหม่</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>ชื่อทรัพย์สิน *</Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <Label>มูลค่า (บาท)</Label>
            <Input
              type="number"
              value={form.value}
              onChange={(e) => setForm({ ...form, value: e.target.value })}
            />
          </div>
          <div>
            <Label>สถานที่เก็บ</Label>
            <Input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
          <div>
            <Label>วันหมดอายุประกัน</Label>
            <Input
              type="date"
              value={form.insurance_expiry}
              onChange={(e) => setForm({ ...form, insurance_expiry: e.target.value })}
            />
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit">บันทึก</Button>
            <Button type="button" variant="outline" onClick={() => router.push('/dashboard')}>
              ยกเลิก
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}