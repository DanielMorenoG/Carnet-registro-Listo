import * as ImageManipulator from "expo-image-manipulator";
import { supabase } from "./supabase";

// Dimensiones del espacio de foto en el carné (proporción 3:4)
const FOTO_WIDTH = 600;
const FOTO_HEIGHT = 800;

/**
 * Procesa la imagen: la redimensiona al tamaño del carné,
 * la convierte a JPEG (fondo blanco automático para PNG transparentes)
 * y la sube al bucket fotos-perfil.
 */
export const uploadFoto = async (
  uri: string,
  userId: string,
): Promise<string | null> => {
  try {
    // 1. Redimensionar y convertir a JPEG con fondo blanco
    //    ImageManipulator aplana la transparencia sobre blanco al guardar como JPEG
    const procesada = await ImageManipulator.manipulateAsync(
      uri,
      [
        {
          resize: {
            width: FOTO_WIDTH,
            height: FOTO_HEIGHT,
          },
        },
      ],
      {
        compress: 0.85,
        format: ImageManipulator.SaveFormat.JPEG, // JPEG = fondo blanco automático
        base64: false,
      },
    );

    const path = `${userId}/perfil.jpg`;

    // 2. Leer la imagen procesada como blob y subir
    const response = await fetch(procesada.uri);
    const blob = await response.blob();

    const { error } = await supabase.storage
      .from("fotos-perfil")
      .upload(path, blob, {
        contentType: "image/jpeg",
        upsert: true,
      });

    if (error) {
      console.error("uploadFoto error:", error.message);
      return null;
    }

    // 3. Retornar URL pública con cache-buster para forzar recarga
    const { data } = supabase.storage.from("fotos-perfil").getPublicUrl(path);
    const url = data.publicUrl;
    return url ? `${url}?t=${Date.now()}` : null;
  } catch (e) {
    console.error("uploadFoto excepción:", e);
    return null;
  }
};
