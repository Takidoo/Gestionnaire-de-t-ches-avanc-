import { useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Plus } from "lucide-react";

interface Props {
  onSubmit: (values: { name: string; description?: string }) => Promise<void>;
}

export const ProjectForm = ({ onSubmit }: Props) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      await onSubmit({ name, description });
      setName("");
      setDescription("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card as="form" className="flex flex-col gap-4 p-5 sm:flex-row sm:items-end" onSubmit={handleSubmit}>
      <div className="flex flex-1 flex-col gap-3 sm:flex-row">
        <Input
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="sm:max-w-[240px]"
        />
        <Input
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="flex-1"
        />
      </div>
      <Button type="submit" disabled={loading}>
        <Plus size={15} />
        {loading ? "Creating..." : "New project"}
      </Button>
    </Card>
  );
};
