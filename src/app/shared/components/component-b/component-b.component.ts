import { Component, Input, OnInit } from '@angular/core';
import { Iinfo } from '../../model/fname.interface';
import { Istudent } from '../../model/istudent.interface';
import { IMobile } from '../../model/mobile.interface';
import { IMovie } from '../../model/movie.interface';
import { ITraveler } from '../../model/Itraveler.interface';
import { IBook, IPlayer, IRestaurant, IShop, ITrainer } from '../../model/fiveobj.interface';
import { IArtist, ICar, IChef, Iconcert, IDeveloper, IDoctor, IEmployee, IEntrepreneur, IGamer, Influencer, IPhotographer, IPilot, IStudents, ITeacher, IYouTuber } from '../../model/fifteentask.interface';

@Component({
  selector: 'app-component-b',
  templateUrl: './component-b.component.html',
  styleUrls: ['./component-b.component.scss']
})
export class ComponentBComponent implements OnInit {
@Input() getPersonInfo!:Iinfo;
@Input()getStudentInfo!:Istudent;
@Input()getmobileinfo!:IMobile;
@Input()getmovieinfo!:IMovie;
@Input()gettravelerinfo!:ITraveler;
@Input()getplayerinfo!:IPlayer;
@Input()getbookinfo!:IBook;
@Input()getshopinfo!:IShop;
@Input()gettrainerInfo!:ITrainer
@Input()getrestaurantinfo!:IRestaurant
@Input()getconcertinfo!:Iconcert;
@Input()getcarInfo!:ICar;
@Input()getteacherinfo!:ITeacher;
@Input()getempinfo!:IEmployee;
@Input()getyoutubinfo!:IYouTuber;
@Input()getgameinfo!:IGamer;
@Input()getdeveloperinfo!:IDeveloper;
@Input()getphotoinfo!:IPhotographer
@Input()getchefinfo!:IChef;
@Input()getartistinfo!:IArtist
@Input()getdoctorinfo!:IDoctor
@Input()getpilotinfo!:IPilot;
@Input()getfluinfo!:Influencer;
@Input()getstudentdeatail!:IStudents;
@Input()getenterinfo!:IEntrepreneur;
university: any;
constructor() { }

  ngOnInit(): void {
  }

}
