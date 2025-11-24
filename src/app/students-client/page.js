"use client";

import { useEffect, useState } from "react";
import { Button, List, Skeleton, Card, message } from "antd";

export default function StudentsClientPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);


  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      message.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Client-side Students</h1>

      <Button
        type="primary"
        onClick={fetchStudents}
        style={{ marginBottom: 20 }}
      >
        Refresh
      </Button>

      <Card>
        {loading ? (
          <>
            <Skeleton active />
            <Skeleton active />
            <Skeleton active />
          </>
        ) : (
          <List
            dataSource={students}
            renderItem={(s) => (
              <List.Item>
                <b>{s.name}</b> — {s.email}
              </List.Item>
            )}
          />
        )}
      </Card>
    </div>
  );
}
