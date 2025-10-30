import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";

export default function SellerSettings() {
  const { user, isAuthenticated } = useAuth();
  const { data: profile, isLoading } = trpc.seller.getProfile.useQuery();
  
  const [storeName, setStoreName] = useState("");
  const [bio, setBio] = useState("");
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [newSpecialty, setNewSpecialty] = useState("");
  const [profileImageUrl, setProfileImageUrl] = useState("");
  const [storefrontSlug, setStorefrontSlug] = useState("");

  useEffect(() => {
    if (profile) {
      setStoreName(profile.storeName || "");
      setBio(profile.bio || "");
      setSpecialties(profile.specialties || []);
      setProfileImageUrl(profile.profileImageUrl || "");
      setStorefrontSlug(user?.storefrontSlug || "");
    }
  }, [profile, user]);

  const utils = trpc.useUtils();
  
  const updateSlug = trpc.storefront.updateSlug.useMutation({
    onSuccess: () => {
      toast.success("URL da loja atualizada com sucesso!");
      utils.auth.me.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const updateProfile = trpc.seller.updateProfile.useMutation({
    onSuccess: () => {
      toast.success("Perfil atualizado com sucesso!");
      utils.seller.getProfile.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleAddSpecialty = () => {
    if (newSpecialty.trim() && !specialties.includes(newSpecialty.trim())) {
      setSpecialties([...specialties, newSpecialty.trim()]);
      setNewSpecialty("");
    }
  };

  const handleRemoveSpecialty = (specialty: string) => {
    setSpecialties(specialties.filter(s => s !== specialty));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile.mutate({
      storeName: storeName || undefined,
      bio: bio || undefined,
      specialties: specialties.length > 0 ? specialties : undefined,
      profileImageUrl: profileImageUrl || undefined,
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="p-6">
            <p>Você precisa estar logado para acessar esta página.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600" />
        <p className="ml-4 text-gray-600">Carregando configurações...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <h1 className="text-2xl font-bold text-green-700 cursor-pointer">Professores Marketplace</h1>
            </Link>
            <nav className="flex gap-4">
              <Link href="/vendedor/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Link href="/configurar-conta">
                <Button variant="outline">Minha Conta</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Configurações da Loja</h1>
          <p className="text-gray-600">
            Personalize o perfil público da sua loja
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Perfil da Loja</CardTitle>
            <CardDescription>
              Essas informações serão exibidas publicamente para os compradores
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Storefront Slug */}
              <div className="space-y-2">
                <Label htmlFor="storefrontSlug">URL da Loja</Label>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <span className="px-3 py-2 bg-gray-100 border border-r-0 rounded-l-md text-sm text-gray-600">
                        /loja/
                      </span>
                      <Input
                        id="storefrontSlug"
                        value={storefrontSlug}
                        onChange={(e) => setStorefrontSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                        placeholder="seu-nome"
                        className="rounded-l-none"
                        maxLength={100}
                      />
                    </div>
                  </div>
                  <Button
                    type="button"
                    onClick={() => updateSlug.mutate({ slug: storefrontSlug })}
                    disabled={!storefrontSlug || updateSlug.isPending}
                    variant="outline"
                  >
                    {updateSlug.isPending ? "Salvando..." : "Atualizar"}
                  </Button>
                </div>
                {user?.storefrontSlug && (
                  <p className="text-xs text-green-600">
                    Sua loja está em: <a href={`/loja/${user.storefrontSlug}`} target="_blank" rel="noopener noreferrer" className="underline">/loja/{user.storefrontSlug}</a>
                  </p>
                )}
                <p className="text-xs text-gray-500">
                  Use apenas letras minúsculas, números e hífens
                </p>
              </div>

              {/* Store Name */}
              <div className="space-y-2">
                <Label htmlFor="storeName">Nome da Loja</Label>
                <Input
                  id="storeName"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="Ex: Materiais da Profa Maria"
                  maxLength={200}
                />
                <p className="text-xs text-gray-500">
                  Um nome atrativo para sua loja
                </p>
              </div>

              {/* Profile Image URL */}
              <div className="space-y-2">
                <Label htmlFor="profileImage">URL da Foto de Perfil</Label>
                <Input
                  id="profileImage"
                  type="url"
                  value={profileImageUrl}
                  onChange={(e) => setProfileImageUrl(e.target.value)}
                  placeholder="https://exemplo.com/foto.jpg"
                />
                {profileImageUrl && (
                  <div className="mt-2">
                    <img
                      src={profileImageUrl}
                      alt="Preview"
                      className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
                      onError={(e) => {
                        e.currentTarget.src = "https://via.placeholder.com/150";
                      }}
                    />
                  </div>
                )}
                <p className="text-xs text-gray-500">
                  Cole o URL de uma imagem hospedada online
                </p>
              </div>

              {/* Bio */}
              <div className="space-y-2">
                <Label htmlFor="bio">Biografia</Label>
                <Textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Conte um pouco sobre você e sua experiência como educador..."
                  rows={5}
                  maxLength={2000}
                />
                <p className="text-xs text-gray-500">
                  {bio.length}/2000 caracteres
                </p>
              </div>

              {/* Specialties */}
              <div className="space-y-2">
                <Label htmlFor="specialties">Especialidades</Label>
                <div className="flex gap-2">
                  <Input
                    id="specialties"
                    value={newSpecialty}
                    onChange={(e) => setNewSpecialty(e.target.value)}
                    placeholder="Ex: Alfabetização, Matemática..."
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSpecialty();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={handleAddSpecialty}
                    variant="outline"
                  >
                    Adicionar
                  </Button>
                </div>
                {specialties.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {specialties.map((specialty) => (
                      <Badge
                        key={specialty}
                        variant="secondary"
                        className="px-3 py-1 text-sm"
                      >
                        {specialty}
                        <button
                          type="button"
                          onClick={() => handleRemoveSpecialty(specialty)}
                          className="ml-2 hover:text-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
                <p className="text-xs text-gray-500">
                  Adicione áreas em que você é especialista
                </p>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={updateProfile.isPending}
                  className="flex-1"
                >
                  {updateProfile.isPending ? "Salvando..." : "Salvar Alterações"}
                </Button>
                <Link href="/vendedor/dashboard">
                  <Button type="button" variant="outline">
                    Cancelar
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
