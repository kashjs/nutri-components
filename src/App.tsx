import { DataTable, type DataTableColumnDef } from '../lib/main';

import { data as dummyData, type Member } from './data';

import { useState } from 'react';



const columnDef: DataTableColumnDef<Member>[] = [
  {
    key: 'id'
  },
  {
    key: 'firstName',
    accessor: (row) => {
      return row.firstName
    },
    width: 'auto'
  },
  {
    key: 'lastNamex',
    accessor: (row) => {
      return row.lastName
    }
  },
  {
    key: 'email'
  },
  {
    key: 'phone'
  },
  {
    key: 'memberSince'
  },
  {
    key: 'tags',
    cellRenderer: (cellValue) => {
      return <>{cellValue.map((tag: string) => <em key={tag}>{tag} </em>)}</>
    }
  },
]

export default function App() {
  const [width, setWidth] = useState<number | string>(700);
  const [height, setHeight] = useState<number | string>(500);
  const [hasMore, setHasmore] = useState(true);
  const [data, setData] = useState(dummyData.slice(0, 10));

  const paginationContext = {
    hasMore: (data.length < dummyData.length) && hasMore,
    loadMore: () => {
      setTimeout(() => {
        setData(dummyData.slice(0, data.length + 10))
      }, 1000);
    }
  }


  return <div>
    <div>
      <label>
        Width:
        <input value={width} type='range' min='300' max='1000' onChange={e => setWidth(e.target.value)}></input>
      </label><br></br>
      <label>
        Height:
        <input value={height} type='range' min='300' max='700' onChange={e => setHeight(e.target.value)}></input>
      </label><br></br>
      <label>
        HasMore: {JSON.stringify(hasMore)}
        <button type='button' onClick={() => { setHasmore(!hasMore) }}>Toggle</button>
      </label>

    </div>
    <DataTable data={data} columnDef={columnDef} width={`${width}px`} height={`${height}px`} paginationContext={paginationContext}></DataTable>
  </div>
}