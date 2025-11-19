#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script para convertir screenshots PNG a JPG para compatibilidad con Claude Code
Uso: python convert-screenshots.py [--delete-png]
"""

import os
import sys
from pathlib import Path
from PIL import Image

# Configurar encoding para Windows
if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8')

def convert_png_to_jpg(png_path, delete_original=False):
    """Convierte un PNG a JPG"""
    try:
        # Abrir PNG
        img = Image.open(png_path)

        # Convertir a RGB (JPG no soporta transparencia)
        if img.mode in ('RGBA', 'LA', 'P'):
            # Crear fondo blanco
            background = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'P':
                img = img.convert('RGBA')
            background.paste(img, mask=img.split()[-1] if img.mode in ('RGBA', 'LA') else None)
            img = background
        elif img.mode != 'RGB':
            img = img.convert('RGB')

        # Guardar como JPG
        jpg_path = png_path.replace('.png', '.jpg')
        img.save(jpg_path, 'JPEG', quality=95, optimize=True)

        print(f"✓ Convertido: {os.path.basename(png_path)} → {os.path.basename(jpg_path)}")

        # Borrar PNG original si se solicita
        if delete_original:
            os.remove(png_path)
            print(f"  ✓ PNG original eliminado")

        return jpg_path

    except Exception as e:
        print(f"✗ Error convirtiendo {png_path}: {e}")
        return None

def main():
    # Buscar todos los PNG en el directorio actual
    current_dir = Path.cwd()
    png_files = list(current_dir.glob('*.png'))

    if not png_files:
        print("No se encontraron archivos PNG en el directorio actual")
        return

    # Verificar si se debe borrar los PNG originales
    delete_png = '--delete-png' in sys.argv

    if delete_png:
        print("⚠️  Modo: Borrar PNG originales después de convertir\n")
    else:
        print("ℹ️  Modo: Mantener PNG originales (usa --delete-png para borrarlos)\n")

    # Convertir cada PNG
    converted = 0
    for png_file in png_files:
        result = convert_png_to_jpg(str(png_file), delete_original=delete_png)
        if result:
            converted += 1

    print(f"\n✓ {converted}/{len(png_files)} archivos convertidos exitosamente")

if __name__ == '__main__':
    main()
