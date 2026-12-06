import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SondageService {
  private apiUrl = 'http://localhost:3000/sondage';
  private apiSondagesUrl = 'http://localhost:3000/sondages';
  private apiSondagesAcceptedUrl = 'http://localhost:3000/sondagesAccepted';
  private confirmUrl = 'http://localhost:3000/confirm';
  private apiSondagesDetailsUrl = 'http://localhost:3000/sondagesd';
  private voteUrl = 'http://localhost:3000/vote';
  
  private confirm = 'http://localhost:3000/confirm';



  private apiUrluser = 'http://localhost:3000/api'; // Remplacez par l'URL de votre backend

  private updatesondageusr='http://localhost:3000/updatesondageuser';




  constructor(private http: HttpClient) {}



  UpdateSondageUser(sondage: any): Observable<any> {
    return this.http.post(`${this.updatesondageusr}`, sondage);
  }

  GetSondageUser(id_user: number) {
    return this.http.get<any[]>(`http://localhost:3000/sondagesOfUsers/${id_user}`);
  }

  getMesSondages(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrluser}/mes-sondages/${userId}`);
  }
  saveSondage(sondage: any): Observable<any> {
    return this.http.post<any>(this.apiUrl,sondage);
  }

  confirmed(id: any): Observable<any> {
    console.log("id valeur",id);
    return this.http.post<any>(this.confirm, { sondageId: id });
  }

  getAllSondages(): Observable<any[]> {
    return this.http.get<any[]>(this.apiSondagesUrl);
  }

  
  getSondages(): Observable<any[]> {
    return this.http.get<any[]>(this.apiSondagesUrl);
  }
  getAllSondagesAccepted(): Observable<any[]> {
    return this.http.get<any[]>(this.apiSondagesAcceptedUrl);
  }

  recordVote(vote: any): Observable<any> {
    const voteUrl = 'http://localhost:3000/vote';
    return this.http.post<any>(voteUrl, vote);
  }

}
  