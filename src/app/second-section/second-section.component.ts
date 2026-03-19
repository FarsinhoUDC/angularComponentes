import { Component } from '@angular/core';

@Component({
  selector: 'app-second-section',
  standalone: true,
  imports: [],
  templateUrl: './second-section.component.html',
  styleUrl: './second-section.component.css'
})
export class SecondSectionComponent {
descripciones: { [key:string]: string } = {
    neural: "La Terapia Neural es un tratamiento que utiliza anestésicos locales para restablecer el flujo eléctrico del sistema nervioso autónomo, aliviando dolores crónicos y mejorando la función orgánica.",
    quiro: "La Quiropraxia se enfoca en el diagnóstico y tratamiento de los trastornos del sistema musculoesquelético, especialmente de la columna vertebral, mediante ajustes manuales precisos.",
    fisio: "La Fisioterapia emplea técnicas físicas como ejercicios, masajes y electroterapia para rehabilitar lesiones, recuperar la movilidad y prevenir discapacidades funcionales.",
    nutricion: "La Nutrición y Dietética Terapéutica diseña planes alimenticios personalizados para tratar enfermedades crónicas, mejorar el metabolismo y promover el bienestar general.",
    otras: "Contamos además con especialidades como Acupuntura, Homeopatía, Medicina Ayurvédica y Terapia Floral, orientadas al equilibrio integral del paciente."
};

   mostrarDescripcion(especialidad:string):void {
    const contenedor = document.getElementById("descripcion-especialidad");
    const texto = document.getElementById("texto-descripcion");
    if(texto && contenedor){
      texto.textContent = this.descripciones[especialidad];
      contenedor.style.display = "block";
    }
  }
}
