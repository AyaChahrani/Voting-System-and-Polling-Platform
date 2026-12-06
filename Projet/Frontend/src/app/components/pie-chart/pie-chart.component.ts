import { Component, Input, OnInit, ElementRef, ViewChild } from '@angular/core';
import * as d3 from 'd3';

@Component({
  selector: 'app-pie-chart',
  imports: [],
  templateUrl: './pie-chart.component.html',
  styleUrl: './pie-chart.component.css'
})
export class PieChartComponent implements OnInit {
  @Input() data: { name: string, value: number }[] = []; // Données du graphique
  @ViewChild('chart', { static: true }) private chartContainer!: ElementRef;

  constructor() { }

  ngOnInit(): void {
    this.createChart();
  }

  createChart(): void {
    const element = this.chartContainer.nativeElement;
    const width = 400;
    const height = 400;
    const radius = Math.min(width, height) / 2;
  
    const svg = d3.select(element)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${width / 2},${height / 2})`);
  
    const color = d3.scaleOrdinal(d3.schemeCategory10);
  
    const pie = d3.pie<{ name: string, value: number }>()
      .value((d) => d.value);
  
    const arc = d3.arc<d3.PieArcDatum<{ name: string, value: number }>>()
      .innerRadius(0)
      .outerRadius(radius);
  
    const arcs = svg.selectAll('arc')
      .data(pie(this.data))
      .enter()
      .append('g')
      .attr('class', 'arc');
  
    arcs.append('path')
      .attr('d', (d) => arc(d) || '') // Utilisez une chaîne vide comme fallback
      .attr('fill', (d, i) => color(i.toString()));
  
    arcs.append('text')
      .attr('transform', (d) => `translate(${arc.centroid(d)})`)
      .attr('text-anchor', 'middle')
      .text((d) => `${d.data.name}: ${d.data.value} (${((d.data.value / d3.sum(this.data, (d) => d.value)) * 100).toFixed(2)}%)`);
  }
}
