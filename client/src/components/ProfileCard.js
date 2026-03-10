import React from 'react';
import { Card, Button } from '../design-system';

export default function ProfileCard({ user }) {
  return (
    <Card className="p-6 flex flex-col gap-4 items-center">
      <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center text-3xl font-bold text-primary mb-2">
        {user.avatar ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-full" /> : user.name[0]}
      </div>
      <h3 className="text-lg font-bold text-secondary font-heading mb-1">{user.name}</h3>
      <div className="text-sm text-muted mb-2">{user.role}</div>
      <Button variant="primary" as="a" href="/profile">View Profile</Button>
    </Card>
  );
}
