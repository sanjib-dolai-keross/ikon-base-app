"use client"

import { RenderAppBreadcrumb } from 'ikoncomponents';
import { useParams, useSearchParams } from 'next/navigation';
import React from 'react'

export default function BreadcrumbComp({level, page, title, keyPrams}: {level: number; page: string; title: string; keyPrams: string}) {
    const searchParams = useSearchParams();
    const params = useParams();
    // console.log(searchParams.get('clusterName'));
    const clusterName = searchParams.get('clusterName');
    const name = searchParams.get('name');
    let url = '';
    if (name) {
        url = `/probe/${page}/${params[page]}?clusterName=${clusterName}&name=${name}`;
    } else {
        url = `/probe/${page}/${params[page]}?clusterName=${clusterName}`;
    }
    return (
        <React.Fragment>
            <RenderAppBreadcrumb breadcrumb={{ level: 1, title: `${title} - ${searchParams.get(keyPrams)}`, href: url }} />
        </React.Fragment>
    );
}

