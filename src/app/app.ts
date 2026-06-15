import { Component } from '@angular/core';
import { NodeComponent } from './node/node.component';

@Component({
  selector: 'app-root',
  imports: [NodeComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  myNode: TreeNode = {
    data: 'Hello World',
    children: [
      { data: 'Nested1', children: [
        { data: 'NextLevel', children: [] }
      ]
      },
      { data: 'Nested2', children: [] }
    ]
  }
}
