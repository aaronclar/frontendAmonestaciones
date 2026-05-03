import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonCard, 
  IonCardHeader, IonCardTitle, IonCardContent, IonItem, 
  IonLabel, IonSelect, IonSelectOption, IonInput, 
  IonRow, IonCol, IonTextarea, IonButton, IonIcon,
  ToastController, LoadingController 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { sendOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    HttpClientModule,
    IonContent, IonHeader, IonTitle, IonToolbar, IonCard, 
    IonCardHeader, IonCardTitle, IonCardContent, IonItem, 
    IonLabel, IonSelect, IonSelectOption, IonInput, 
    IonRow, IonCol, IonTextarea, IonButton, IonIcon
  ]
})
export class HomePage implements OnInit {
  alumnos: any[] = [];
  private API_URL = 'http://localhost:3000';

  // Modelo del formulario
  form = {
    alumno_id: null,
    nombre_profesor: '',
    email_profesor: '',
    asignatura: '',
    fecha_incidente: new Date().toISOString().split('T')[0],
    hora_incidente: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
    descripcion_conducta: ''
  };

  constructor(
    private http: HttpClient,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {
    // Registrar el icono de enviar
    addIcons({ sendOutline });
  }

  ngOnInit() {
    this.cargarAlumnos();
  }

  cargarAlumnos() {
    this.http.get<any[]>(`${this.API_URL}/alumnos`).subscribe({
      next: (res) => this.alumnos = res,
      error: (err) => this.mostrarToast('Error cargando alumnos', 'danger')
    });
  }

  async enviarAmonestacion() {
    const loading = await this.loadingCtrl.create({
      message: 'Registrando amonestación...'
    });
    await loading.present();

    this.http.post(`${this.API_URL}/amonestaciones`, this.form).subscribe({
      next: async (res: any) => {
        await loading.dismiss();
        this.mostrarToast('Amonestación enviada con éxito', 'success');
        this.limpiarFormulario();
      },
      error: async (err) => {
        await loading.dismiss();
        const msg = err.error?.error || 'Error en el servidor';
        this.mostrarToast(msg, 'danger');
      }
    });
  }

  async mostrarToast(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 3000,
      color: color,
      position: 'bottom'
    });
    toast.present();
  }

  limpiarFormulario() {
    this.form.alumno_id = null;
    this.form.descripcion_conducta = '';
    this.form.nombre_profesor = '';
    this.form.email_profesor = '';
    this.form.asignatura = '';
    this.form.fecha_incidente = new Date().toISOString().split('T')[0];
    this.form.hora_incidente = new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  }
}